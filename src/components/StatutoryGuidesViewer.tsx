import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Download,
  ExternalLink,
  Search,
  Eye,
  BookOpen,
  ShieldCheck,
  CalendarCheck,
  Sparkles,
  CheckCircle2,
  Columns2,
} from "lucide-react";
import { STATUTORY_GUIDES, StatutoryGuideItem } from "../data/statutoryGuides";

interface StatutoryGuidesViewerProps {
  compact?: boolean;
  initialGuideId?: string;
}

export const StatutoryGuidesViewer: React.FC<StatutoryGuidesViewerProps> = ({
  compact = false,
  initialGuideId,
}) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [selectedId, setSelectedId] = useState<string>(
    initialGuideId || STATUTORY_GUIDES[0].id
  );
  const [viewMode, setViewMode] = useState<"contents" | "pdf" | "split">("split");

  const categories = [
    "All",
    "Labour Acts",
    "Registration Process",
    "Entity & Directors",
    "Charges & Fees",
  ];

  const filteredGuides = useMemo(() => {
    const q = search.trim().toLowerCase();
    return STATUTORY_GUIDES.filter((g) => {
      const catOk = category === "All" || g.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.shortTitle.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.highlights.some((h) => h.toLowerCase().includes(q)) ||
        g.sections.some(
          (s) =>
            s.heading.toLowerCase().includes(q) ||
            s.paragraphs?.some((p) => p.toLowerCase().includes(q)) ||
            s.bullets?.some((b) => b.toLowerCase().includes(q))
        )
      );
    });
  }, [search, category]);

  const selectedGuide: StatutoryGuideItem = useMemo(() => {
    return (
      filteredGuides.find((g) => g.id === selectedId) ||
      filteredGuides[0] ||
      STATUTORY_GUIDES[0]
    );
  }, [filteredGuides, selectedId]);

  const pillarBadgeStyle = (pillar: StatutoryGuideItem["pillar"]) => {
    if (pillar === "CA") {
      return "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800";
    }
    if (pillar === "LAW") {
      return "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800";
    }
    return "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800";
  };

  return (
    <div className="space-y-6">
      {/* Filter & Search Bar */}
      <div className="spatial-card p-4 sm:p-5 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                category === cat
                  ? "bg-[#0B2559] text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search PF, ESI, OPC, SPICe+, fees..."
            className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C59B27]/50"
          />
        </div>
      </div>

      {/* Main Master-Detail Library Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Guide Selector List (4 cols) */}
        <div className="lg:col-span-4 space-y-3">
          {filteredGuides.length === 0 ? (
            <div className="spatial-card p-6 text-center text-xs text-slate-500">
              No statutory guides matched "{search}". Try clearing your filter.
            </div>
          ) : (
            filteredGuides.map((guide) => {
              const isSelected = guide.id === selectedGuide.id;
              return (
                <button
                  key={guide.id}
                  onClick={() => setSelectedId(guide.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer space-y-2.5 ${
                    isSelected
                      ? "bg-white dark:bg-slate-900 border-[#C59B27] ring-2 ring-[#C59B27]/25 shadow-md"
                      : "spatial-card hover:border-slate-300 dark:hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md border ${pillarBadgeStyle(
                        guide.pillar
                      )}`}
                    >
                      {guide.pillar} · {guide.category}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {guide.pages} Pages PDF
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-extrabold text-[#0B2559] dark:text-white leading-snug">
                      {guide.shortTitle}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                      {guide.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {guide.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right: Inside-the-PDF Reader + Live PDF Preview (8 cols) */}
        <div className="lg:col-span-8 spatial-card overflow-hidden">
          {/* Document Toolbar */}
          <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0B2559] text-white">
                    {selectedGuide.docCode}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    CorpSetu Watermarked Official Guide
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#0B2559] dark:text-white">
                  {selectedGuide.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedGuide.summary}
                </p>
              </div>

              <div className="flex flex-wrap sm:flex-col items-stretch gap-2 shrink-0">
                <a
                  href={selectedGuide.pdfUrl}
                  download={selectedGuide.fileName}
                  className="corpsetu-btn-navy text-xs py-2 px-3.5 inline-flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
                <a
                  href={selectedGuide.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 inline-flex items-center justify-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#C59B27]" />
                  <span>Open Full PDF</span>
                </a>
              </div>
            </div>

            {/* View Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="inline-flex p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800 gap-1">
                <button
                  onClick={() => setViewMode("split")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                    viewMode === "split"
                      ? "bg-white dark:bg-slate-900 text-[#0B2559] dark:text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                  }`}
                >
                  <Columns2 className="w-3.5 h-3.5" />
                  <span>Contents + Live PDF</span>
                </button>
                <button
                  onClick={() => setViewMode("contents")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                    viewMode === "contents"
                      ? "bg-white dark:bg-slate-900 text-[#0B2559] dark:text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Inside PDF (Quick Read)</span>
                </button>
                <button
                  onClick={() => setViewMode("pdf")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                    viewMode === "pdf"
                      ? "bg-white dark:bg-slate-900 text-[#0B2559] dark:text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Live PDF Frame</span>
                </button>
              </div>

              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                File: <code className="font-mono text-slate-700 dark:text-slate-300">{selectedGuide.fileName}</code>
              </span>
            </div>
          </div>

          {/* Content Body */}
          <div className="p-5 sm:p-6 space-y-6">
            {/* Structured Inside-the-PDF View */}
            {(viewMode === "contents" || viewMode === "split") && (
              <div className="space-y-5">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#C59B27]">
                  <FileText className="w-4 h-4" />
                  <span>What Is Inside This PDF — Structured Breakdown</span>
                </div>

                {selectedGuide.sections.map((sec, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-2xl bg-slate-50/80 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 space-y-3"
                  >
                    <h4 className="text-sm font-extrabold text-[#0B2559] dark:text-white">
                      {sec.heading}
                    </h4>

                    {sec.paragraphs?.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                      >
                        {p}
                      </p>
                    ))}

                    {sec.bullets && (
                      <ul className="space-y-2">
                        {sec.bullets.map((b, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {sec.table && (
                      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="bg-[#0B2559] text-white">
                              {sec.table.headers.map((hdr, hIdx) => (
                                <th key={hIdx} className="px-3.5 py-2.5 font-bold">
                                  {hdr}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200 dark:divide-slate-700 bg-white dark:bg-slate-900">
                            {sec.table.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                              >
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`px-3.5 py-2.5 ${
                                      cIdx === 0
                                        ? "font-bold text-[#0B2559] dark:text-white whitespace-nowrap"
                                        : "text-slate-700 dark:text-slate-300"
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                ))}

                {/* Callout */}
                <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-[#C59B27] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="text-xs font-extrabold text-[#0B2559] dark:text-amber-200">
                      {selectedGuide.callout.title}
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {selectedGuide.callout.text}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Embedded Live Watermarked PDF Viewer */}
            {(viewMode === "pdf" || viewMode === "split") && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B2559] dark:text-blue-300">
                    <Eye className="w-4 h-4" />
                    <span>Actual Watermarked PDF Preview ({selectedGuide.pages} Pages)</span>
                  </div>
                  <a
                    href={selectedGuide.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#C59B27] hover:underline inline-flex items-center gap-1"
                  >
                    Expand Fullscreen <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="rounded-2xl border border-slate-300 dark:border-slate-700 overflow-hidden bg-slate-100 dark:bg-slate-950 shadow-inner">
                  <iframe
                    key={selectedGuide.pdfUrl}
                    src={`${selectedGuide.pdfUrl}#view=FitH`}
                    title={selectedGuide.title}
                    className={`w-full ${
                      compact ? "h-[460px]" : viewMode === "pdf" ? "h-[680px]" : "h-[540px]"
                    } border-0`}
                  />
                </div>
              </div>
            )}

            {/* Sticky Retention CTA at bottom of PDF preview */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#0B2559] to-[#133880] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#E5B842]">
                  Need Help Implementing {selectedGuide.shortTitle}?
                </div>
                <p className="text-xs text-slate-200">
                  Don't navigate multiple government portals alone. Let CorpSetu's CA, CS &amp; Legal desk handle filings end-to-end.
                </p>
              </div>
              <Link
                to="/consultations"
                className="corpsetu-btn-gold text-xs py-2.5 px-4 shrink-0 inline-flex items-center gap-1.5 font-bold shadow-md"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Talk to Specialist</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
