import React from "react";
import { useSearchParams, Link } from "react-router-dom";
import { BookOpen, ArrowRight, ShieldCheck } from "lucide-react";
import { StatutoryGuidesViewer } from "../../components/StatutoryGuidesViewer";

interface StatutoryGuidesPageProps {
  insideDashboard?: boolean;
}

export const StatutoryGuidesPage: React.FC<StatutoryGuidesPageProps> = ({
  insideDashboard = false,
}) => {
  const [searchParams] = useSearchParams();
  const initialGuideId = searchParams.get("guide") || undefined;

  return (
    <div
      className={`${
        insideDashboard ? "max-w-7xl mx-auto" : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10"
      } space-y-8`}
    >
      {/* Hero Header */}
      <div className="spatial-surface rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-[11px] font-extrabold uppercase tracking-wider text-[#C59B27]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Statutory Knowledge Library · Official Watermarked PDFs</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2559] dark:text-white tracking-tight">
            Indian Acts, Incorporation Process &amp; Standard Charges
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
            Read what is inside every statutory handbook directly on this page — EPF Act, ESI uses &amp; benefits, SPICe+ company registration steps, Single Company (OPC) director rules, and standard fee schedules — or download the official CorpSetu-watermarked PDFs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-2 rounded-xl border border-emerald-200 dark:border-emerald-800">
            <ShieldCheck className="w-4 h-4" />
            <span>5 Verified Guides Ready</span>
          </div>
          {!insideDashboard && (
            <Link
              to="/consultations"
              className="corpsetu-btn-gold text-xs py-2.5 px-4 inline-flex items-center gap-1.5 shadow-sm"
            >
              <span>Book Expert Call</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Interactive Viewer */}
      <StatutoryGuidesViewer initialGuideId={initialGuideId} />
    </div>
  );
};
