import React, { useState } from "react";
import {
  ClipboardCheck,
  UserCheck,
  PhoneCall,
  FileSpreadsheet,
  FileCheck2,
  Check,
  Clock,
  AlertCircle,
  Copy,
  Download,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Phone,
  Mail,
  Building2,
  Calendar,
  XCircle,
} from "lucide-react";
import { ConsultationItem, consultationsApi } from "../api/client";

interface Props {
  consultation: ConsultationItem;
  compact?: boolean;
  onViewAll?: () => void;
  showSelector?: boolean;
  allConsultations?: ConsultationItem[];
  onSelectConsultation?: (item: ConsultationItem) => void;
  onCancel?: (id: string) => void;
}

interface StepInfo {
  number: number;
  id: string;
  label: string;
  sublabel: string;
  icon: React.ElementType;
  state: "completed" | "current" | "upcoming" | "cancelled";
  description: string;
  timestamp?: string;
}

export const ConsultationStatusStepper: React.FC<Props> = ({
  consultation,
  compact = false,
  onViewAll,
  showSelector = false,
  allConsultations = [],
  onSelectConsultation,
  onCancel,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyId = () => {
    navigator.clipboard.writeText(consultation.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Determine current progression index (1 to 5) based on database status and timestamps
  const getStepProgress = (): { currentStep: number; isCancelled: boolean; isNotAccepted: boolean } => {
    const s = consultation.status;
    const isCancelled = s === "Cancelled";
    const isNotAccepted = s === "Not Accepted";

    if (isCancelled) {
      return { currentStep: 1, isCancelled: true, isNotAccepted: false };
    }

    if (s === "Completed") {
      return { currentStep: 5, isCancelled: false, isNotAccepted: false };
    }

    if (consultation.document_sent_at) {
      return { currentStep: 5, isCancelled: false, isNotAccepted: false };
    }

    if (consultation.questionnaire_sent_at) {
      return { currentStep: 4, isCancelled: false, isNotAccepted: false };
    }

    if (s === "Consulted" || s === "In Progress" || isNotAccepted) {
      // Specialist call finished; currently in Questionnaire & KYC stage
      return { currentStep: 4, isCancelled: false, isNotAccepted };
    }

    if (s === "Scheduled") {
      // Call is scheduled; active on step 3
      return { currentStep: 3, isCancelled: false, isNotAccepted: false };
    }

    // Default: "Requested" -> Desk assigned immediately upon booking, awaiting Specialist Call (Step 3 active)
    return { currentStep: 3, isCancelled: false, isNotAccepted: false };
  };

  const { currentStep, isCancelled, isNotAccepted } = getStepProgress();

  // Specialist fallback based on pillar
  const expertName =
    consultation.assigned_expert ||
    (consultation.pillar === "CS"
      ? "CS Priyanjali Sen"
      : consultation.pillar === "CA"
      ? "CA Aniket Kulkarni"
      : consultation.pillar === "LAW"
      ? "Adv. Rajesh Varma"
      : "Senior Advisory Desk");

  const expertRole =
    consultation.expert_role ||
    (consultation.pillar === "CS"
      ? "FCS #11428 · Secretarial Lead"
      : consultation.pillar === "CA"
      ? "FCA #418290 · Tax Partner"
      : consultation.pillar === "LAW"
      ? "High Court Advocate"
      : "Corporate Advisory Lead");

  const steps: StepInfo[] = [
    {
      number: 1,
      id: "logged",
      label: "Request Logged",
      sublabel: "Details confirmed in registry",
      icon: ClipboardCheck,
      state: isCancelled ? "cancelled" : currentStep > 1 ? "completed" : "current",
      description: "Consultation request recorded and official confirmation email dispatched to your inbox.",
      timestamp: consultation.created_at ? new Date(consultation.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : undefined,
    },
    {
      number: 2,
      id: "desk_assigned",
      label: "Advisory Desk Assigned",
      sublabel: expertName,
      icon: UserCheck,
      state: isCancelled ? "cancelled" : currentStep > 2 ? "completed" : currentStep === 2 ? "current" : "completed",
      description: `Assigned directly to ${expertName} (${expertRole}) for technical preliminary screening.`,
      timestamp: "Instant Allocation",
    },
    {
      number: 3,
      id: "specialist_call",
      label: "Specialist Consultation Call",
      sublabel: isNotAccepted
        ? "Call Completed · Proposal Reviewed"
        : currentStep > 3
        ? "Call Completed"
        : "Advisory Call Active",
      icon: PhoneCall,
      state: isCancelled
        ? "cancelled"
        : currentStep > 3
        ? "completed"
        : currentStep === 3
        ? "current"
        : "upcoming",
      description: currentStep === 3
        ? `Our specialist partner will call you at ${consultation.phone_number} within the 24–48 hour turnaround window to discuss your compliance requirements.`
        : `Strategy discussion completed with ${expertName}. Scope and statutory roadmap reviewed.`,
      timestamp: currentStep >= 3 ? (consultation.preferred_time_slot || "Within 24–48 Hours") : undefined,
    },
    {
      number: 4,
      id: "questionnaire_kyc",
      label: "Questionnaire & KYC",
      sublabel: consultation.questionnaire_sent_at ? "Questionnaire Dispatched" : "Statutory KYC Verification",
      icon: FileSpreadsheet,
      state: isCancelled
        ? "cancelled"
        : currentStep > 4
        ? "completed"
        : currentStep === 4
        ? "current"
        : "upcoming",
      description: currentStep === 4
        ? "Information collection form and director KYC verification. Check your registered email for direct questionnaire access."
        : "Director ID proof, registered office address verification, and corporate constitution documentation.",
      timestamp: consultation.questionnaire_sent_at ? new Date(consultation.questionnaire_sent_at).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : undefined,
    },
    {
      number: 5,
      id: "blueprint_ready",
      label: "Statutory Blueprint Ready",
      sublabel: consultation.document_sent_at ? "Document Dossier Delivered" : "ROC Filing Dossier Ready",
      icon: FileCheck2,
      state: isCancelled
        ? "cancelled"
        : currentStep === 5
        ? "completed"
        : "upcoming",
      description: "Official Incorporation Dossier, MCA SPICe+ Blueprint, GST filing guide, and legal agreement pack compiled and verified.",
      timestamp: consultation.document_sent_at ? new Date(consultation.document_sent_at).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : undefined,
    },
  ];

  const pillarColor =
    consultation.pillar === "CS"
      ? "bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-700"
      : consultation.pillar === "CA"
      ? "bg-blue-100 text-blue-900 border-blue-300 dark:bg-blue-950/60 dark:text-blue-200 dark:border-blue-700"
      : consultation.pillar === "LAW"
      ? "bg-purple-100 text-purple-900 border-purple-300 dark:bg-purple-950/60 dark:text-purple-200 dark:border-purple-700"
      : "bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-700";

  return (
    <div className="spatial-surface rounded-3xl p-5 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-xl space-y-6 relative overflow-hidden transition-all">
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#C59B27]/10 via-transparent to-transparent pointer-events-none rounded-full blur-2xl" />

      {/* Header Row: Tracking ID, Pillar Badge, Multi-Consultation Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono font-extrabold text-xs sm:text-sm text-[#0B2559] dark:text-white bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-700">
              {consultation.id}
            </span>
            <button
              type="button"
              onClick={handleCopyId}
              className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 transition-colors"
              title="Copy Reference ID"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            </button>

            <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${pillarColor}`}>
              {consultation.pillar} Advisory Desk
            </span>

            {/* SLA Badge */}
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-[11px] font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>SLA: Response within 24–48 Hours</span>
            </div>
          </div>

          <h2 className="text-base sm:text-lg font-extrabold text-[#0B2559] dark:text-white tracking-tight flex items-center gap-2">
            <span>{consultation.topic}</span>
            {consultation.company_name && (
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                ({consultation.company_name})
              </span>
            )}
          </h2>
          {consultation.notes && (
            <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 italic font-normal">
              "{consultation.notes}"
            </p>
          )}
        </div>

        {/* Action Button & Selector */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          {showSelector && allConsultations.length > 1 && onSelectConsultation && (
            <select
              value={consultation.id}
              onChange={(e) => {
                const target = allConsultations.find((c) => c.id === e.target.value);
                if (target) onSelectConsultation(target);
              }}
              className="glass-input !py-1 !px-2.5 text-xs font-bold text-[#0B2559] dark:text-white"
            >
              {allConsultations.map((c) => (
                <option key={c.id} value={c.id} className="bg-slate-900 text-white">
                  {c.id} ({c.pillar}) - {c.status}
                </option>
              ))}
            </select>
          )}

          <a
            href={consultationsApi.getPdfUrl(consultation.id, consultation.pdf_summary_url)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-[#0B2559] dark:text-slate-200 text-xs font-bold transition-all shadow-xs"
            title="Download Official Structured PDF Summary"
          >
            <Download className="w-3.5 h-3.5 text-[#C59B27]" />
            <span className="hidden sm:inline">PDF Dossier</span>
          </a>

          {onViewAll && (
            <button
              type="button"
              onClick={onViewAll}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#C59B27] hover:text-[#0B2559] dark:hover:text-[#E5B842] transition-colors"
            >
              <span>All Requests</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* 5-STAGE AMAZON/SWIGGY STYLE HORIZONTAL STEPPER               */}
      {/* ───────────────────────────────────────────────────────────── */}
      <div className="pt-2 pb-2 relative z-10">
        {/* Desktop / Tablet Stepper (Horizontal) */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Background Track Line */}
            <div className="absolute top-5 left-10 right-10 h-1 bg-slate-200 dark:bg-slate-800 -z-0 rounded-full" />

            {/* Completed Progress Track Line */}
            <div
              className="absolute top-5 left-10 h-1 bg-gradient-to-r from-emerald-500 via-[#C59B27] to-emerald-600 -z-0 rounded-full transition-all duration-700 ease-out"
              style={{
                width: isCancelled
                  ? "0%"
                  : `${Math.min(100, Math.max(0, ((currentStep - 1) / 4) * 100))}%`,
              }}
            />

            {/* Stepper Nodes */}
            <div className="grid grid-cols-5 relative z-10">
              {steps.map((st) => {
                const isCompleted = st.state === "completed";
                const isCurrent = st.state === "current";
                const isUpcoming = st.state === "upcoming";

                return (
                  <div key={st.id} className="flex flex-col items-center text-center px-1">
                    {/* Node Circle */}
                    <div
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-xs transition-all duration-300 ${
                        isCompleted
                          ? "bg-emerald-600 text-white shadow-md shadow-emerald-500/20 ring-4 ring-emerald-100 dark:ring-emerald-950/60"
                          : isCurrent
                          ? "bg-[#C59B27] text-white shadow-lg shadow-amber-500/30 ring-4 ring-amber-200 dark:ring-amber-950/80 scale-110"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border border-slate-300 dark:border-slate-700"
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="w-5 h-5 stroke-[2.5]" />
                      ) : (
                        <st.icon className="w-5 h-5" />
                      )}
                    </div>

                    {/* Step Label & Subtitle */}
                    <div className="mt-3 space-y-0.5">
                      <div className="flex items-center justify-center gap-1">
                        <span className="text-[10px] font-bold text-slate-400">Step {st.number}</span>
                        {isCurrent && (
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C59B27] animate-ping" />
                        )}
                      </div>
                      <h4
                        className={`text-xs font-bold leading-tight ${
                          isCompleted
                            ? "text-slate-900 dark:text-white"
                            : isCurrent
                            ? "text-[#C59B27] dark:text-[#E5B842] font-extrabold"
                            : "text-slate-400 dark:text-slate-500"
                        }`}
                      >
                        {st.label}
                      </h4>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate max-w-[140px] font-medium">
                        {st.sublabel}
                      </p>
                      {st.timestamp && (
                        <span className="inline-block text-[9px] font-semibold text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-800/80 px-1.5 py-0.5 rounded">
                          {st.timestamp}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile / Small Screen Stepper (Vertical Swiggy-style Layout) */}
        <div className="md:hidden space-y-3">
          {steps.map((st, idx) => {
            const isCompleted = st.state === "completed";
            const isCurrent = st.state === "current";
            const isLast = idx === steps.length - 1;

            return (
              <div key={st.id} className="flex items-start gap-3 relative">
                {/* Connecting Vertical Line */}
                {!isLast && (
                  <div
                    className={`absolute left-4 top-8 bottom-0 w-0.5 ${
                      isCompleted ? "bg-emerald-500" : "bg-slate-200 dark:bg-slate-800"
                    }`}
                  />
                )}

                {/* Circle Icon */}
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-xs relative z-10 ${
                    isCompleted
                      ? "bg-emerald-600 text-white shadow-xs"
                      : isCurrent
                      ? "bg-[#C59B27] text-white shadow-md ring-2 ring-amber-200 dark:ring-amber-900"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-400"
                  }`}
                >
                  {isCompleted ? <Check className="w-4 h-4" /> : <st.icon className="w-4 h-4" />}
                </div>

                {/* Text Description */}
                <div className="pb-3 flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-bold ${
                        isCurrent
                          ? "text-[#C59B27] dark:text-[#E5B842]"
                          : isCompleted
                          ? "text-slate-900 dark:text-white"
                          : "text-slate-400"
                      }`}
                    >
                      {st.number}. {st.label}
                    </span>
                    {st.timestamp && (
                      <span className="text-[10px] text-slate-400 font-medium">{st.timestamp}</span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                    {st.sublabel}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* LIVE ACTIVE STAGE CARD (Eliminating Client Anxiety)           */}
      {/* ───────────────────────────────────────────────────────────── */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50/90 via-slate-50 to-blue-50/70 dark:from-slate-800/80 dark:via-slate-800/50 dark:to-slate-800/80 border border-amber-200/80 dark:border-slate-700 text-xs relative z-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#C59B27] text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
              <Sparkles className="w-4 h-4 animate-spin-slow" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-[#0B2559] dark:text-white uppercase tracking-wider text-[11px]">
                  Current Phase: {steps[currentStep - 1]?.label}
                </span>
                <span className="px-2 py-0.2 rounded-full bg-[#C59B27]/20 text-[#0B2559] dark:text-[#E5B842] font-mono font-bold text-[10px]">
                  Phase {currentStep} of 5
                </span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                {steps[currentStep - 1]?.description}
              </p>
            </div>
          </div>

          {/* Quick Connect / Contact Details */}
          <div className="flex items-center gap-2 self-end sm:self-center flex-shrink-0 pt-2 sm:pt-0">
            <div className="text-right hidden lg:block">
              <div className="text-[10px] text-slate-500 font-medium">Designated Specialist</div>
              <div className="font-bold text-slate-900 dark:text-white">{expertName}</div>
            </div>

            <div className="flex items-center gap-1.5">
              <a
                href={`tel:${consultation.phone_number}`}
                title={`Direct call to ${consultation.phone_number}`}
                className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 px-2.5 py-1 rounded-xl border border-emerald-200 dark:border-emerald-800 flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Phone className="w-3 h-3" />
                <span>Call to: {consultation.phone_number}</span>
              </a>
              {onCancel && !["Completed", "Cancelled"].includes(consultation.status) && (
                <button
                  type="button"
                  onClick={() => onCancel(consultation.id)}
                  className="px-2.5 py-1 rounded-xl border border-rose-200 dark:border-rose-900/60 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-[11px] font-bold transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
