"""
CorpSetu Statutory & Process Guide PDF Generator
Generates concise, authentic, security-watermarked PDF handbooks covering:
1. EPF Act, 1952 (Applicability, Contributions & Compliance)
2. ESI Act, 1948 (Benefits, Uses & Employer/Employee Coverage)
3. Company Registration Process (MCA SPICe+ Step-by-Step)
4. Single Company (OPC) & Director Governance Rules
5. Standard Company Charges & Statutory Fee Schedule

Note: All statutory rates, percentages, wage limits, penalties, and fee amounts
are stated "According to Government Norms" per official notifications.
"""
import os
import sys
from pathlib import Path

# Ensure backend/ is on sys.path
BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
)

from app.document_engine.pdf_generator import (
    NumberedCanvas,
    CORPSETU_NAVY,
    CORPSETU_GOLD,
    EMERALD_LIGHT,
    EMERALD_BORDER,
    BLUE_LIGHT,
    BLUE_BORDER,
    GOLD_LIGHT,
    GOLD_BORDER,
    TEXT_BODY,
    TEXT_MUTED,
    BG_LIGHT,
    BORDER_COLOR,
)


def _get_styles():
    styles = getSampleStyleSheet()
    return {
        "kicker": ParagraphStyle(
            "GuideKicker",
            parent=styles["Normal"],
            fontName="Helvetica-Bold",
            fontSize=8.5,
            textColor=CORPSETU_GOLD,
            spaceAfter=4,
            leading=11,
        ),
        "title": ParagraphStyle(
            "GuideTitle",
            parent=styles["Title"],
            fontName="Helvetica-Bold",
            fontSize=20,
            textColor=CORPSETU_NAVY,
            spaceAfter=6,
            leading=24,
            alignment=0,
        ),
        "subtitle": ParagraphStyle(
            "GuideSubtitle",
            parent=styles["Normal"],
            fontName="Helvetica",
            fontSize=10,
            textColor=TEXT_MUTED,
            spaceAfter=12,
            leading=14,
        ),
        "h2": ParagraphStyle(
            "GuideH2",
            parent=styles["Heading2"],
            fontName="Helvetica-Bold",
            fontSize=12.5,
            textColor=CORPSETU_NAVY,
            spaceBefore=12,
            spaceAfter=6,
            leading=16,
        ),
        "body": ParagraphStyle(
            "GuideBody",
            parent=styles["Normal"],
            fontName="Helvetica",
            fontSize=9.5,
            textColor=TEXT_BODY,
            spaceAfter=6,
            leading=14,
        ),
        "bullet": ParagraphStyle(
            "GuideBullet",
            parent=styles["Normal"],
            fontName="Helvetica",
            fontSize=9.3,
            textColor=TEXT_BODY,
            leftIndent=14,
            bulletIndent=4,
            spaceAfter=4,
            leading=13.5,
        ),
        "cell_hdr": ParagraphStyle(
            "CellHdr",
            parent=styles["Normal"],
            fontName="Helvetica-Bold",
            fontSize=8.5,
            textColor=colors.white,
            leading=11,
        ),
        "cell": ParagraphStyle(
            "CellBody",
            parent=styles["Normal"],
            fontName="Helvetica",
            fontSize=8.5,
            textColor=TEXT_BODY,
            leading=12,
        ),
        "cell_bold": ParagraphStyle(
            "CellBold",
            parent=styles["Normal"],
            fontName="Helvetica-Bold",
            fontSize=8.5,
            textColor=CORPSETU_NAVY,
            leading=12,
        ),
        "callout": ParagraphStyle(
            "Callout",
            parent=styles["Normal"],
            fontName="Helvetica",
            fontSize=9,
            textColor=CORPSETU_NAVY,
            leading=13,
        ),
    }


def _make_header_banner(st, badge_text: str, title: str, subtitle: str, doc_code: str):
    elements = []
    banner_data = [
        [
            Paragraph("<b>CORPSETU</b>  |  LAW • CS • CA — ONE BRIDGE", ParagraphStyle(
                "TopBrand", fontName="Helvetica-Bold", fontSize=8.5, textColor=colors.white, leading=11
            )),
            Paragraph(f"REF: {doc_code}", ParagraphStyle(
                "TopRef", fontName="Helvetica-Bold", fontSize=8, textColor=CORPSETU_GOLD, alignment=2, leading=11
            )),
        ]
    ]
    banner = Table(banner_data, colWidths=[4.7 * inch, 2.2 * inch])
    banner.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), CORPSETU_NAVY),
        ("TOPPADDING", (0, 0), (-1, -1), 8),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 8),
        ("LEFTPADDING", (0, 0), (-1, -1), 12),
        ("RIGHTPADDING", (0, 0), (-1, -1), 12),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
    ]))
    elements.append(banner)
    elements.append(Spacer(1, 14))
    elements.append(Paragraph(badge_text.upper(), st["kicker"]))
    elements.append(Paragraph(title, st["title"]))
    elements.append(Paragraph(subtitle, st["subtitle"]))
    elements.append(HRFlowable(width="100%", thickness=1.2, color=CORPSETU_GOLD, spaceAfter=12))
    return elements


def _styled_table(rows, col_widths, st):
    formatted = []
    for r_idx, row in enumerate(rows):
        new_row = []
        for c_idx, cell in enumerate(row):
            if r_idx == 0:
                new_row.append(Paragraph(str(cell), st["cell_hdr"]))
            elif c_idx == 0:
                new_row.append(Paragraph(str(cell), st["cell_bold"]))
            else:
                new_row.append(Paragraph(str(cell), st["cell"]))
        formatted.append(new_row)

    t = Table(formatted, colWidths=col_widths, repeatRows=1)
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), CORPSETU_NAVY),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, BG_LIGHT]),
        ("GRID", (0, 0), (-1, -1), 0.5, BORDER_COLOR),
        ("TOPPADDING", (0, 0), (-1, -1), 6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
        ("LEFTPADDING", (0, 0), (-1, -1), 8),
        ("RIGHTPADDING", (0, 0), (-1, -1), 8),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ]))
    return t


def _callout_box(st, heading: str, body: str, bg=GOLD_LIGHT, border=GOLD_BORDER):
    t = Table(
        [[Paragraph(f"<b>{heading}</b><br/>{body}", st["callout"])]],
        colWidths=[6.9 * inch],
    )
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), bg),
        ("BOX", (0, 0), (-1, -1), 0.9, border),
        ("TOPPADDING", (0, 0), (-1, -1), 9),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 9),
        ("LEFTPADDING", (0, 0), (-1, -1), 12),
        ("RIGHTPADDING", (0, 0), (-1, -1), 12),
    ]))
    return t


def _build_pdf(out_path: Path, doc_title: str, story_fn):
    out_path.parent.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(
        str(out_path),
        pagesize=letter,
        leftMargin=0.8 * inch,
        rightMargin=0.8 * inch,
        topMargin=0.75 * inch,
        bottomMargin=0.75 * inch,
        title=doc_title,
        author="CorpSetu Advisory Suite",
    )
    st = _get_styles()
    story = story_fn(st)
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"Generated: {out_path} ({out_path.stat().st_size} bytes)")


# ─────────────────────────────────────────────────────────────────────────────
# 1. EPF ACT GUIDE
# ─────────────────────────────────────────────────────────────────────────────
def build_epf_guide(st):
    story = _make_header_banner(
        st,
        "Labour & Social Security Compliance · Act Handbook",
        "Employees' Provident Fund (EPF) Act, 1952",
        "What EPF is, statutory applicability rules, contribution structure (According to Government Norms), required documents, and compliance timeline.",
        "CS-ACT-EPF-01",
    )
    story.append(Paragraph("1. What is the PF (EPF) Act?", st["h2"]))
    story.append(Paragraph(
        "The <b>Employees' Provident Funds &amp; Miscellaneous Provisions Act, 1952 (EPF Act)</b> is a central social security legislation "
        "administered by EPFO (Ministry of Labour &amp; Employment, Govt. of India). It creates a mandatory retirement savings corpus, "
        "pension fund (EPS), and life insurance cover (EDLI) for salaried employees.",
        st["body"],
    ))

    story.append(Paragraph("2. When Does EPF Registration Become Mandatory?", st["h2"]))
    story.append(_styled_table([
        ["Parameter", "Statutory Rule / Provision"],
        ["Mandatory Headcount", "Any establishment employing <b>20 or more persons</b> (including contractual/permanent staff) or as notified According to Government Norms."],
        ["Wage Ceiling", "Applicable up to statutory Basic + DA wage ceiling <b>According to Government Norms</b>; optional coverage above ceiling."],
        ["Voluntary Coverage", "Startups with fewer than 20 employees can register voluntarily (with majority employee consent) via Shram Suvidha / SPICe+ AGILE-PRO-S."],
        ["Once Covered Rule", "Once covered under the EPF Act, the establishment remains covered even if employee count later drops below threshold."],
    ], [2.1 * inch, 4.8 * inch], st))

    story.append(Paragraph("3. Contribution Structure (According to Government Norms)", st["h2"]))
    story.append(_styled_table([
        ["Component", "Employee Share", "Employer Share", "Where It Goes"],
        ["EPF Account", "According to Government Norms", "According to Government Norms", "Employee's PF Savings Account (interest declared annually According to Government Norms)"],
        ["EPS (Pension Scheme)", "Nil (Employer-funded)", "According to Government Norms", "Employee Pension Scheme (subject to statutory wage cap According to Government Norms)"],
        ["EDLI (Life Insurance)", "Nil (Employer-funded)", "According to Government Norms", "Group life insurance cover up to statutory ceiling According to Government Norms"],
        ["EPF Admin Charges", "Nil", "According to Government Norms", "EPFO statutory administration fee (subject to minimum fee According to Government Norms)"],
        ["Total Statutory Outflow", "According to Government Norms", "According to Government Norms", "Combined monthly payroll allocation per EPFO circulars"],
    ], [1.65 * inch, 1.3 * inch, 1.3 * inch, 2.65 * inch], st))

    story.append(Paragraph("4. Documents &amp; Inputs Required for EPF Registration", st["h2"]))
    for b in [
        "<b>Entity Proof:</b> Certificate of Incorporation (COI) / Partnership Deed / GST Certificate &amp; Company PAN.",
        "<b>Address Proof:</b> Registered Office utility bill / Rent Agreement + NOC from property owner.",
        "<b>Banking &amp; Signatory:</b> Cancelled cheque of Current Account + Class-3 DSC of Authorized Director.",
        "<b>Director / Employee Details:</b> PAN, Aadhaar, mobile, email, date of joining, and salary breakup of initial staff.",
    ]:
        story.append(Paragraph(f"• {b}", st["bullet"]))

    story.append(Spacer(1, 8))
    story.append(_callout_box(
        st,
        "Monthly Filing Deadline &amp; Statutory Compliance",
        "Monthly ECR (Electronic Challan cum Return) must be filed and paid by the <b>15th of every following month</b>. "
        "Employer PF contributions qualify for tax deduction According to Government Norms, while delayed filings attract statutory damages and interest According to Government Norms under Sec 7Q/14B.",
    ))
    return story


# ─────────────────────────────────────────────────────────────────────────────
# 2. ESI ACT GUIDE
# ─────────────────────────────────────────────────────────────────────────────
def build_esi_guide(st):
    story = _make_header_banner(
        st,
        "Employee Healthcare & Welfare · Act Handbook",
        "Employees' State Insurance (ESI) Act, 1948",
        "Key uses, medical & cash benefits for employees, applicability thresholds, contribution rates (According to Government Norms), and checklist.",
        "CS-ACT-ESI-02",
    )
    story.append(Paragraph("1. Why ESI Exists &amp; Its Practical Uses", st["h2"]))
    story.append(Paragraph(
        "The <b>ESI Act, 1948</b> provides an integrated, cashless healthcare and social insurance safety net for Indian workers and their dependents. "
        "For employers, it shifts unpredictable employee hospitalization, maternity pay, and workplace injury liabilities onto the ESIC statutory insurance fund "
        "at a nominal employer contribution rate prescribed <b>According to Government Norms</b>.",
        st["body"],
    ))

    story.append(Paragraph("2. Key Uses &amp; Benefits Covered Under ESIC", st["h2"]))
    story.append(_styled_table([
        ["Benefit Category", "Coverage &amp; Employee / Employer Use"],
        ["Full Medical Benefit", "Cashless OPD, specialist consultations, diagnostics, medicines &amp; hospitalization at ESIC hospitals for <b>employee + dependent family</b> from Day 1 (coverage According to Government Norms)."],
        ["Sickness Benefit", "Daily wage cash compensation paid during certified medical leave for eligible duration <b>According to Government Norms</b>."],
        ["Maternity Benefit", "Paid maternity leave wages funded directly by ESIC for statutory maternity period <b>According to Government Norms</b> — relieving employers of payroll burden."],
        ["Disablement Benefit", "Periodic wage compensation for temporary or permanent workplace injury / occupational disease <b>According to Government Norms</b>."],
        ["Dependent Pension", "Monthly pension paid to dependents in case of fatal employment injury plus funeral assistance <b>According to Government Norms</b>."],
    ], [1.75 * inch, 5.15 * inch], st))

    story.append(Paragraph("3. Applicability Thresholds &amp; Contribution Rates", st["h2"]))
    story.append(_styled_table([
        ["Rule / Field", "Statutory Provision"],
        ["Employee Threshold", "<b>10 or more employees</b> (or state-specific establishment threshold According to Government Norms)."],
        ["Gross Wage Limit", "Applicable to employees earning gross wages up to the statutory ceiling (including PwD relaxation) <b>According to Government Norms</b>."],
        ["Contribution Split", "<b>Employer Share &amp; Employee Share:</b> Applicable contribution rates <b>According to Government Norms</b>."],
        ["Filing Frequency", "Monthly challan payment by <b>15th of next month</b> + Half-yearly return summaries."],
    ], [2.0 * inch, 4.9 * inch], st))

    story.append(Paragraph("4. Registration Checklist &amp; Employer Obligations", st["h2"]))
    for b in [
        "<b>New Companies via SPICe+:</b> ESIC code is generated automatically at incorporation via AGILE-PRO-S; monthly return filing activates once threshold headcount is reached.",
        "<b>Documents Needed:</b> COI / Registration License, PAN, Bank Cancelled Cheque, Director KYC, and employee family details for e-Pehchan card issuance.",
        "<b>Nil / Timely Filing:</b> Even if eligible staff count fluctuates temporarily, file Nil / timely returns to avoid ESIC inspection notices.",
    ]:
        story.append(Paragraph(f"• {b}", st["bullet"]))

    story.append(Spacer(1, 8))
    story.append(_callout_box(
        st,
        "CorpSetu Advisory Tip: EPF + ESI Combined Payroll Setup",
        "New startups often register both EPFO and ESIC during incorporation (via SPICe+) to stay tender-ready for corporate and government contracts while maintaining compliant threshold intimations.",
        bg=EMERALD_LIGHT, border=EMERALD_BORDER,
    ))
    return story


# ─────────────────────────────────────────────────────────────────────────────
# 3. COMPANY REGISTRATION PROCESS
# ─────────────────────────────────────────────────────────────────────────────
def build_registration_process_guide(st):
    story = _make_header_banner(
        st,
        "MCA Incorporation Roadmap · End-to-End Workflow",
        "Company Registration Process in India (SPICe+)",
        "Step-by-step incorporation workflow from Digital Signatures and Name Reservation to CIN, PAN, TAN, and Post-Incorporation Filings.",
        "CS-PROC-REG-03",
    )
    story.append(Paragraph("1. Pre-Incorporation Preparation (Days 1–2)", st["h2"]))
    story.append(Paragraph(
        "Under the Companies Act, 2013, all Private Limited, OPC, and Section 8 companies are incorporated electronically through the "
        "Ministry of Corporate Affairs (MCA) V3 portal using the integrated <b>SPICe+ (INC-32)</b> web workflow.",
        st["body"],
    ))

    story.append(Paragraph("2. Stage-by-Stage Registration Process (7–10 Working Days)", st["h2"]))
    story.append(_styled_table([
        ["Stage", "Action &amp; MCA Form", "Outcome &amp; Timeline"],
        ["Step 1: DSC &amp; KYC", "Procure Class-3 <b>Digital Signature Certificates (DSC)</b> for all proposed directors &amp; subscribers; collect PAN, Aadhaar, photo &amp; utility bills.", "Electronic signing capability enabled (1–2 Days)"],
        ["Step 2: Name Check &amp; Part A", "Screen proposed names against <b>MCA Rule 8</b> &amp; Trademark Classes; submit <b>SPICe+ Part A</b> (2 name choices + NIC business code).", "Name reserved for 20 days (1–2 Days)"],
        ["Step 3: Drafting Charter Docs", "Draft <b>e-MOA (INC-33)</b> (main objects &amp; capital clause) and <b>e-AOA (INC-34)</b> (governance, share transfer &amp; board rules).", "Charter documents finalized &amp; digitally signed"],
        ["Step 4: SPICe+ Part B &amp; DIN", "Fill capital structure, registered office proof (Rent Agreement + NOC + recent bill), and auto-apply DIN for up to 3 first-time directors.", "Integrated incorporation application ready"],
        ["Step 5: AGILE-PRO-S &amp; Stamp", "Link GSTIN, EPFO, ESIC, Professional Tax, and Current Bank Account opening in <b>INC-35</b>; remit state stamp duty &amp; ROC fees According to Government Norms.", "Single-window statutory submission"],
        ["Step 6: COI, PAN &amp; TAN", "CRC (Central Registration Centre) verifies forms and issues Certificate of Incorporation (COI) with <b>CIN, PAN &amp; TAN</b>.", "Legal entity officially born (3–5 Days post filing)"],
        ["Step 7: Post-Inc Mandatory", "Deposit subscription capital in bank, appoint Statutory Auditor (<b>ADT-1</b> within 30 days), and file <b>INC-20A</b> Commencement of Business within 180 days.", "Company ready to invoice &amp; raise funds"],
    ], [1.25 * inch, 3.6 * inch, 2.05 * inch], st))

    story.append(Paragraph("3. Core Documents Checklist", st["h2"]))
    for b in [
        "<b>Promoters / Directors:</b> PAN Card, Aadhaar / Passport / Voter ID, latest 2-month Bank Statement / Mobile Bill, Passport Photo.",
        "<b>Registered Office:</b> Electricity / Water / Gas Bill (not older than 2 months), Rent Agreement (if rented), and signed Owner NOC.",
        "<b>Capital Decisions:</b> Authorized &amp; Paid-up Share Capital allocation and face value per share structured According to Government Norms / MOA provisions.",
    ]:
        story.append(Paragraph(f"• {b}", st["bullet"]))

    story.append(Spacer(1, 8))
    story.append(_callout_box(
        st,
        "Important Warning: INC-20A &amp; Name Rejection Risks",
        "Failure to file <b>Form INC-20A</b> within 180 days attracts statutory penalties on both company and directors <b>According to Government Norms</b> and risks ROC strike-off. "
        "CorpSetu's pre-screening automatically validates Rule 8 name conflicts before filing to avoid resubmission delays.",
    ))
    return story


# ─────────────────────────────────────────────────────────────────────────────
# 4. SINGLE COMPANY (OPC) & DIRECTORS GUIDE
# ─────────────────────────────────────────────────────────────────────────────
def build_opc_director_guide(st):
    story = _make_header_banner(
        st,
        "Entity Structuring &amp; Governance · Act Handbook",
        "Single Company (OPC) &amp; Director Framework",
        "Complete guide to One Person Company (Section 2(62) Companies Act, 2013), solo founder rules, nominee requirement, and director duties.",
        "CS-STRUCT-OPC-04",
    )
    story.append(Paragraph("1. What is a Single Company / One Person Company (OPC)?", st["h2"]))
    story.append(Paragraph(
        "Under <b>Section 2(62) of the Companies Act, 2013</b>, a <b>One Person Company (OPC)</b> allows a single individual to incorporate "
        "a separate legal corporate entity with <b>sole shareholding control</b> and <b>limited personal liability</b>—without needing a second co-founder.",
        st["body"],
    ))

    story.append(Paragraph("2. Eligibility &amp; Mandatory Director / Nominee Rules", st["h2"]))
    story.append(_styled_table([
        ["Governance Rule", "Statutory Requirement for Single Company (OPC)"],
        ["Shareholder / Member", "Strictly <b>1 individual shareholder</b> (must be a natural person, Indian Citizen, and Resident in India — minimum stay threshold According to Government Norms)."],
        ["Directors Allowed", "Minimum <b>1 Director</b> (the founder themselves); up to 15 directors can be appointed on the Board without increasing shareholders."],
        ["Mandatory Nominee (INC-3)", "The sole member <b>must nominate 1 person</b> in Form INC-3 who automatically becomes the shareholder in case of death or incapacity."],
        ["1-OPC Restriction", "An individual cannot incorporate or act as nominee in more than <b>1 OPC</b> at the same time."],
        ["No Minor / Corporate Member", "Minors, HUFs, or another company/LLP cannot become a member or nominee of an OPC."],
        ["Voluntary Conversion", "An OPC can convert into a Private Limited Company anytime (previous turnover/capital lock-ins were relaxed According to Government Norms)."],
    ], [2.1 * inch, 4.8 * inch], st))

    story.append(Paragraph("3. OPC vs. Private Limited Company — Quick Comparison", st["h2"]))
    story.append(_styled_table([
        ["Feature", "One Person Company (OPC)", "Private Limited Company (Pvt Ltd)"],
        ["Founders Needed", "1 Member + 1 Nominee", "Minimum 2 Shareholders + 2 Directors"],
        ["Equity Fundraising", "Cannot issue ESOPs or equity to VCs directly", "Preferred by Angels, VCs &amp; ESOP plans"],
        ["Board Meetings", "Minimum 1 meeting per half-year (if 1 director)", "Minimum 4 Board Meetings per year"],
        ["Annual Filings", "AOC-4, MGT-7A (Cash Flow Statement exempt)", "AOC-4, MGT-7, Statutory Audit, ADT-1"],
        ["Corporate Tax Rate", "Applicable base tax rate + surcharge/cess According to Government Norms", "Applicable base tax rate + surcharge/cess According to Government Norms"],
    ], [1.7 * inch, 2.55 * inch, 2.65 * inch], st))

    story.append(Paragraph("4. Key Annual Responsibilities of Every Director (OPC &amp; Pvt Ltd)", st["h2"]))
    for b in [
        "<b>DIR-3 KYC:</b> Mandatory annual KYC verification on MCA portal before <b>30th September</b> (late fee applicable According to Government Norms).",
        "<b>MBP-1 &amp; DIR-8:</b> Annual disclosure of director interest in other entities and non-disqualification declaration.",
        "<b>Statutory Audit &amp; ROC:</b> Appoint CA Auditor within 30 days of incorporation and file AOC-4 &amp; MGT-7A annually.",
    ]:
        story.append(Paragraph(f"• {b}", st["bullet"]))

    story.append(Spacer(1, 8))
    story.append(_callout_box(
        st,
        "Which Should You Choose?",
        "Choose <b>OPC</b> if you are a solo consultant, D2C founder, or bootstrapped business seeking limited liability with full control. "
        "Choose <b>Private Limited</b> if you have 2 or more co-founders or plan to raise external equity funding.",
        bg=BLUE_LIGHT, border=BLUE_BORDER,
    ))
    return story


# ─────────────────────────────────────────────────────────────────────────────
# 5. STANDARD COMPANY CHARGES & FEE SCHEDULE
# ─────────────────────────────────────────────────────────────────────────────
def build_standard_charges_guide(st):
    story = _make_header_banner(
        st,
        "Transparent Fee Structure · Government &amp; Compliance",
        "Standard Company Setup &amp; Compliance Charges",
        "Structured reference guide to Government MCA fees, State Stamp Duty, DSC charges, and annual CA/CS statutory filings (According to Government Norms).",
        "CS-FIN-FEES-05",
    )
    story.append(Paragraph("1. Government &amp; Statutory Incorporation Fee Components", st["h2"]))
    story.append(Paragraph(
        "Company registration charges in India consist of two parts: (A) <b>Direct Government / MCA &amp; Stamp Duty</b> payable to the Ministry "
        "and State Treasury, and (B) <b>Professional CS/CA Certification &amp; Filing Scope</b>. All statutory charges and slabs apply <b>According to Government Norms</b>.",
        st["body"],
    ))

    story.append(_styled_table([
        ["Fee Component", "Applicable Statutory Charge", "Governing Rule &amp; Variability"],
        ["Class-3 DSC (Directors)", "According to Government Norms", "Issued by licensed Certifying Authorities with USB e-Token per director."],
        ["SPICe+ Name Reservation", "According to Government Norms", "Fixed MCA Part A application fee (allows 2 proposed name choices)."],
        ["MCA SPICe+ Registration Fee", "According to Government Norms", "Based on Authorized Capital slab and small-company exemptions notified by MCA."],
        ["PAN &amp; TAN Issuance Fee", "According to Government Norms", "Auto-computed inside the integrated SPICe+ application."],
        ["State Stamp Duty (MOA/AOA)", "According to Government Norms", "Varies by State of Registered Office &amp; Authorized Capital slab."],
        ["LLP Formation Govt Fee", "According to Government Norms", "Slab-based contribution fee + State LLP Agreement Stamp Duty."],
    ], [2.0 * inch, 1.95 * inch, 2.95 * inch], st))

    story.append(Paragraph("2. Standard Registration &amp; Compliance Scopes", st["h2"]))
    story.append(_styled_table([
        ["Service Scope", "Typical Timeline", "Fee Structure"],
        ["Private Limited Incorporation", "7 – 10 Working Days", "According to Government Norms + Advisory Scope (based on State Stamp Duty &amp; DSC count)"],
        ["One Person Company (OPC)", "7 – 10 Working Days", "According to Government Norms + Advisory Scope (1 Director + 1 Nominee DSC)"],
        ["LLP Registration", "7 – 12 Working Days", "According to Government Norms + Advisory Scope (includes Designated Partner DPIN &amp; Agreement)"],
        ["GST Registration + MSME Udyam", "3 – 7 Working Days", "According to Government Norms (zero statutory portal fee; advisory verification)"],
        ["EPF + ESI Employer Registration", "3 – 5 Working Days", "According to Government Norms + Filing Scope"],
        ["Trademark Application (TM-A)", "1 – 2 Days Filing", "According to Government Norms (based on MSME/Startup vs Corporate applicant status)"],
    ], [2.15 * inch, 1.35 * inch, 3.4 * inch], st))

    story.append(Paragraph("3. Annual Post-Incorporation Compliance Costs (What to Plan For)", st["h2"]))
    for b in [
        "<b>MCA Annual ROC Filings (AOC-4, MGT-7, ADT-1, INC-20A):</b> Statutory fees &amp; late filing penalties apply <b>According to Government Norms</b>.",
        "<b>Statutory Audit &amp; Corporate ITR (CA Certification):</b> Mandatory for every Pvt Ltd &amp; OPC; statutory filing &amp; tax slabs apply <b>According to Government Norms</b>.",
        "<b>Director DIR-3 KYC:</b> Mandatory annual filing before 30 Sept (late fee applies <b>According to Government Norms</b>).",
        "<b>Monthly GST &amp; TDS Retainers:</b> Tax rates, challans &amp; return schedules apply <b>According to Government Norms</b> based on invoice volume.",
    ]:
        story.append(Paragraph(f"• {b}", st["bullet"]))

    story.append(Spacer(1, 8))
    story.append(_callout_box(
        st,
        "Request an Exact State-Wise Fee Breakup Inside CorpSetu",
        "Because State Stamp Duty and statutory slabs vary across States, entity types, and capital structures, "
        "use CorpSetu's <b>Interactive Setup Estimator</b> or book a complimentary CA/CS Advisory Call for an exact official breakup.",
        bg=EMERALD_LIGHT, border=EMERALD_BORDER,
    ))
    return story


def generate_all_statutory_guides():
    out_dir = BACKEND_DIR.parent / "public" / "docs" / "statutory"
    guides = [
        ("epf_act_guide.pdf", "CorpSetu Guide — EPF Act, 1952", build_epf_guide),
        ("esi_act_guide.pdf", "CorpSetu Guide — ESI Act, 1948", build_esi_guide),
        ("company_registration_process.pdf", "CorpSetu Guide — Company Registration Process", build_registration_process_guide),
        ("opc_and_director_guide.pdf", "CorpSetu Guide — Single Company (OPC) & Directors", build_opc_director_guide),
        ("standard_company_charges.pdf", "CorpSetu Guide — Standard Company Charges", build_standard_charges_guide),
    ]
    for filename, title, builder in guides:
        _build_pdf(out_dir / filename, title, builder)


if __name__ == "__main__":
    generate_all_statutory_guides()
