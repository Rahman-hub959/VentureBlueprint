from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from app.config import settings

# If SQLite, add check_same_thread=False
connect_args = {}
db_url = settings.normalized_database_url if hasattr(settings, "normalized_database_url") else settings.DATABASE_URL
if db_url.startswith("postgres://"):
    db_url = db_url.replace("postgres://", "postgresql://", 1)

if db_url.startswith("sqlite"):
    connect_args = {"check_same_thread": False}

engine = create_engine(
    db_url,
    connect_args=connect_args,
    pool_pre_ping=True
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def migrate_db_schema():
    """
    Ensures that any columns defined in SQLAlchemy models that are missing
    from existing database tables are automatically added via ALTER TABLE.
    This handles migrations seamlessly in production environments (like PostgreSQL on Railway)
    where Base.metadata.create_all() does not alter existing tables.
    """
    from sqlalchemy import inspect, text
    import logging

    logger = logging.getLogger("corpsetu.database")
    try:
        inspector = inspect(engine)
        existing_tables = set(inspector.get_table_names())
        is_postgres = engine.dialect.name == "postgresql"

        with engine.begin() as conn:
            for table_name, table in Base.metadata.tables.items():
                if table_name in existing_tables:
                    existing_cols = {c["name"] for c in inspector.get_columns(table_name)}
                    for col in table.columns:
                        if col.name not in existing_cols:
                            col_type = col.type.compile(engine.dialect)
                            default_clause = ""
                            if col.default is not None and hasattr(col.default, "arg"):
                                arg = col.default.arg
                                if isinstance(arg, bool):
                                    if is_postgres:
                                        default_clause = f" DEFAULT {'TRUE' if arg else 'FALSE'}"
                                    else:
                                        default_clause = f" DEFAULT {1 if arg else 0}"
                                elif isinstance(arg, (int, float)):
                                    default_clause = f" DEFAULT {arg}"
                                elif isinstance(arg, str):
                                    default_clause = f" DEFAULT '{arg}'"

                            if is_postgres:
                                sql = f"ALTER TABLE {table_name} ADD COLUMN IF NOT EXISTS {col.name} {col_type}{default_clause}"
                            else:
                                sql = f"ALTER TABLE {table_name} ADD COLUMN {col.name} {col_type}{default_clause}"

                            logger.info("Migrating schema: %s", sql)
                            conn.execute(text(sql))
        logger.info("Database schema verification and migration complete.")
    except Exception as e:
        logger.warning("Schema auto-migration encountered warning: %s", e)

