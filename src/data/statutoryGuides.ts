export interface StatutoryGuideSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface StatutoryGuideItem {
  id: string;
  docCode: string;
  title: string;
  shortTitle: string;
  category: "Labour Acts" | "Registration Process" | "Entity & Directors" | "Charges & Fees";
  pillar: "CS" | "CA" | "LAW";
  pdfUrl: string;
  fileName: string;
  pages: number;
  summary: string;
  highlights: string[];
  callout: {
    title: string;
    text: string;
  };
  sections: StatutoryGuideSection[];
}

export const STATUTORY_GUIDES: StatutoryGuideItem[] = [
  {
    id: "epf-act",
    docCode: "CS-ACT-EPF-01",
    title: "Employees' Provident Fund (EPF) Act, 1952",
    shortTitle: "PF / EPF Act & Requirements",
    category: "Labour Acts",
    pillar: "CS",
    pdfUrl: "/docs/statutory/epf_act_guide.pdf",
    fileName: "CorpSetu_EPF_Act_1952_Guide.pdf",
    pages: 2,
    summary:
      "What the PF Act is, when 20+ employee mandatory coverage applies, employer/employee contribution structure (According to Government Norms), and required registration documents.",
    highlights: ["20+ Staff Mandatory", "EPFO Statutory Split", "15th Monthly ECR"],
    callout: {
      title: "Monthly Filing Deadline & Statutory Compliance",
      text: "Monthly ECR must be filed and paid by the 15th of every following month. Employer PF contributions qualify for tax deduction According to Government Norms.",
    },
    sections: [
      {
        heading: "1. What is the PF (EPF) Act?",
        paragraphs: [
          "The Employees' Provident Funds & Miscellaneous Provisions Act, 1952 (EPF Act) is administered by EPFO (Ministry of Labour & Employment). It creates a mandatory retirement savings corpus, pension fund (EPS), and life insurance cover (EDLI) for salaried employees.",
        ],
      },
      {
        heading: "2. Mandatory Applicability Rules",
        table: {
          headers: ["Parameter", "Statutory Rule / Provision"],
          rows: [
            ["Mandatory Headcount", "Any establishment employing 20 or more persons (permanent or contractual) or as notified According to Government Norms."],
            ["Wage Ceiling", "Applicable up to statutory Basic + DA wage ceiling According to Government Norms; optional coverage above ceiling."],
            ["Voluntary Coverage", "Startups with fewer than 20 employees can opt in voluntarily via SPICe+ AGILE-PRO-S or Shram Suvidha."],
            ["Once Covered Rule", "Once covered under EPF, compliance continues even if staff strength later drops below threshold."],
          ],
        },
      },
      {
        heading: "3. Contribution Split (According to Government Norms)",
        table: {
          headers: ["Component", "Employee Share", "Employer Share", "Purpose"],
          rows: [
            ["EPF Account", "According to Government Norms", "According to Government Norms", "Employee's PF Savings Account (interest declared annually According to Government Norms)"],
            ["EPS (Pension)", "Nil (Employer-funded)", "According to Government Norms", "Employee Pension Scheme (subject to statutory wage cap According to Government Norms)"],
            ["EDLI (Life Cover)", "Nil (Employer-funded)", "According to Government Norms", "Group life insurance cover up to statutory ceiling According to Government Norms"],
            ["Admin Charges", "Nil", "According to Government Norms", "EPFO statutory admin fee (minimum fee According to Government Norms)"],
          ],
        },
      },
      {
        heading: "4. Documents Required for PF Registration",
        bullets: [
          "Entity Proof: Certificate of Incorporation (COI) / Partnership Deed / GST Certificate & Company PAN.",
          "Address Proof: Registered Office electricity/water bill or Rent Agreement + Owner NOC.",
          "Banking & DSC: Cancelled Current Account cheque + Class-3 DSC of Authorized Director.",
          "Employee Details: PAN, Aadhaar, mobile, joining date, and salary breakup of initial staff.",
        ],
      },
    ],
  },
  {
    id: "esi-act",
    docCode: "CS-ACT-ESI-02",
    title: "Employees' State Insurance (ESI) Act, 1948",
    shortTitle: "ESI Act Uses & Benefits",
    category: "Labour Acts",
    pillar: "CS",
    pdfUrl: "/docs/statutory/esi_act_guide.pdf",
    fileName: "CorpSetu_ESI_Act_1948_Guide.pdf",
    pages: 2,
    summary:
      "Practical uses of ESI for both employers and employees—cashless medical cover, paid maternity relief, sickness cash benefits, and contribution rules (According to Government Norms).",
    highlights: ["10+ Staff Threshold", "Govt Wage Ceiling", "ESIC Statutory Split"],
    callout: {
      title: "CorpSetu Advisory Tip: Tender Readiness",
      text: "Registering both EPFO & ESIC at incorporation via SPICe+ keeps your company tender-ready for enterprise and government contracts.",
    },
    sections: [
      {
        heading: "1. Why ESI Exists & Its Practical Uses",
        paragraphs: [
          "The ESI Act, 1948 provides cashless healthcare and social insurance for workers and their dependents. For employers, it transfers unpredictable hospitalization, maternity pay, and workplace injury liabilities onto the ESIC statutory fund at a nominal employer contribution rate prescribed According to Government Norms.",
        ],
      },
      {
        heading: "2. Key Uses & Benefits Under ESIC",
        table: {
          headers: ["Benefit", "Employee & Employer Coverage"],
          rows: [
            ["Full Medical Care", "Cashless OPD, specialist care, diagnostics & hospitalization for employee + family from Day 1 (coverage According to Government Norms)."],
            ["Sickness Cash Benefit", "Daily wage cash compensation paid during certified illness for eligible duration According to Government Norms."],
            ["Maternity Benefit", "Paid maternity leave wages funded directly by ESIC for statutory period According to Government Norms — relieving employers of payroll burden."],
            ["Disablement & Pension", "Periodic wage compensation for employment injury disability or fatal accident plus funeral assistance According to Government Norms."],
          ],
        },
      },
      {
        heading: "3. Thresholds & Contribution Rates",
        table: {
          headers: ["Rule / Field", "Statutory Provision"],
          rows: [
            ["Employee Threshold", "10 or more employees (or state-specific establishment threshold According to Government Norms)."],
            ["Gross Wage Ceiling", "Applicable to employees earning gross wages up to statutory ceiling (including PwD relaxation) According to Government Norms."],
            ["Contribution Rates", "Employer Share & Employee Share: Applicable rates According to Government Norms."],
            ["Monthly Due Date", "Monthly challan payment by 15th of the following month."],
          ],
        },
      },
    ],
  },
  {
    id: "registration-process",
    docCode: "CS-PROC-REG-03",
    title: "Company Registration Process in India (MCA SPICe+)",
    shortTitle: "Company Registration Process",
    category: "Registration Process",
    pillar: "CS",
    pdfUrl: "/docs/statutory/company_registration_process.pdf",
    fileName: "CorpSetu_Company_Registration_Process.pdf",
    pages: 2,
    summary:
      "End-to-end 7-stage MCA V3 incorporation workflow covering DSC, Rule 8 Name Check, SPICe+ Part A & B, e-MOA/e-AOA, AGILE-PRO-S, COI/PAN/TAN, and INC-20A.",
    highlights: ["7–10 Working Days", "SPICe+ Integrated", "COI + PAN + TAN"],
    callout: {
      title: "Mandatory Post-Incorporation Deadline (INC-20A)",
      text: "File Commencement of Business (Form INC-20A) within 180 days of incorporation after depositing share subscription capital to avoid statutory ROC penalties According to Government Norms.",
    },
    sections: [
      {
        heading: "1. Stage-by-Stage Incorporation Process",
        table: {
          headers: ["Stage", "MCA Form / Action", "Outcome & Timeline"],
          rows: [
            ["Step 1: DSC & KYC", "Class-3 Digital Signatures for directors; PAN, Aadhaar & address proof.", "Signing enabled (1–2 Days)"],
            ["Step 2: Name Check (Part A)", "Rule 8 & Trademark check; file SPICe+ Part A with 2 name choices.", "Name reserved 20 days (1–2 Days)"],
            ["Step 3: Charter Docs", "Draft e-MOA (INC-33) and e-AOA (INC-34) for objects & governance.", "Signed electronically"],
            ["Step 4: SPICe+ Part B", "Capital structure, registered office docs, DIN allocation (up to 3).", "Core application ready"],
            ["Step 5: AGILE-PRO-S", "Link GSTIN, EPFO, ESIC, PTax & Bank Account in INC-35 + Stamp Duty According to Government Norms.", "Single-window filing"],
            ["Step 6: COI, PAN & TAN", "CRC verification & approval of Certificate of Incorporation.", "Legal entity formed (3–5 Days)"],
            ["Step 7: Post-Inc Filings", "Bank deposit, ADT-1 (Auditor in 30d), and INC-20A (within 180d).", "Fully operational"],
          ],
        },
      },
      {
        heading: "2. Core Documents Checklist",
        bullets: [
          "Promoters / Directors: PAN Card, Aadhaar/Passport, latest 2-month Bank Statement or utility bill, Passport Photo.",
          "Registered Office: Electricity/Water Bill (<2 months old), Rent Agreement + signed Owner NOC.",
          "Capital Structure: Authorized & Paid-up Share Capital allocation structured According to Government Norms / MOA provisions.",
        ],
      },
    ],
  },
  {
    id: "opc-directors",
    docCode: "CS-STRUCT-OPC-04",
    title: "Single Company (OPC) & Director Governance Rules",
    shortTitle: "Single Company & Directors",
    category: "Entity & Directors",
    pillar: "LAW",
    pdfUrl: "/docs/statutory/opc_and_director_guide.pdf",
    fileName: "CorpSetu_Single_Company_OPC_Directors_Guide.pdf",
    pages: 2,
    summary:
      "How a Single Person Company (OPC under Sec 2(62)) works, sole member + nominee requirements, director eligibility, OPC vs Pvt Ltd comparison, and DIR-3 KYC.",
    highlights: ["1 Member + 1 Nominee", "Limited Liability", "Easy Pvt Ltd Conversion"],
    callout: {
      title: "OPC vs Private Limited Decision Rule",
      text: "Choose OPC for solo control and limited liability without a co-founder; choose Private Limited if you plan to raise external equity funding or issue ESOPs.",
    },
    sections: [
      {
        heading: "1. Single Company (OPC) Eligibility & Director Rules",
        table: {
          headers: ["Rule", "Statutory Provision (Companies Act, 2013)"],
          rows: [
            ["Shareholder / Member", "1 natural person who is an Indian Citizen & Resident in India (minimum stay threshold According to Government Norms)."],
            ["Board of Directors", "Minimum 1 Director (the founder); up to 15 directors can be appointed without adding shareholders."],
            ["Mandatory Nominee", "1 Nominee must be appointed in Form INC-3 to inherit membership in case of death/incapacity."],
            ["1-OPC Limit", "An individual cannot form or be nominee in more than 1 OPC simultaneously."],
            ["Voluntary Conversion", "Can convert to Private Limited anytime (previous turnover/capital lock-ins relaxed According to Government Norms)."],
          ],
        },
      },
      {
        heading: "2. OPC vs Private Limited Comparison",
        table: {
          headers: ["Feature", "One Person Company (OPC)", "Private Limited Company"],
          rows: [
            ["Founders Required", "1 Member + 1 Nominee", "Min 2 Shareholders + 2 Directors"],
            ["VC Fundraising / ESOPs", "Not directly permitted", "Preferred by Angels, VCs & ESOP plans"],
            ["Board Meetings", "Minimum 1 per half-year (if single director)", "Minimum 4 Board Meetings per year"],
            ["Annual Filings", "AOC-4, MGT-7A (Cash Flow exempt)", "AOC-4, MGT-7, Statutory Audit, ADT-1"],
            ["Corporate Tax Rate", "Applicable rate + surcharge/cess According to Government Norms", "Applicable rate + surcharge/cess According to Government Norms"],
          ],
        },
      },
      {
        heading: "3. Mandatory Director Compliances",
        bullets: [
          "DIR-3 KYC: Annual DIN verification before 30th September (late fee applies According to Government Norms).",
          "MBP-1 & DIR-8: Annual director interest & non-disqualification disclosures.",
          "Statutory Audit: Compulsory CA audit and AOC-4 / MGT-7A filing every financial year.",
        ],
      },
    ],
  },
  {
    id: "standard-charges",
    docCode: "CS-FIN-FEES-05",
    title: "Standard Company Setup & Compliance Charges",
    shortTitle: "Standard Charges & Fees",
    category: "Charges & Fees",
    pillar: "CA",
    pdfUrl: "/docs/statutory/standard_company_charges.pdf",
    fileName: "CorpSetu_Standard_Company_Charges.pdf",
    pages: 2,
    summary:
      "Structured reference to Government MCA fees, State Stamp Duty variations, DSC & PAN/TAN components, registration scopes, and yearly CA/CS filings (According to Government Norms).",
    highlights: ["MCA Govt Fee Rules", "State Stamp Duty Slabs", "Annual Compliance Scope"],
    callout: {
      title: "Request an Exact State-Wise Fee Breakup?",
      text: "Because State Stamp Duty and statutory slabs vary across States and Authorized Capital, use CorpSetu's Estimator or book a complimentary CA/CS review for an exact quote.",
    },
    sections: [
      {
        heading: "1. Direct Government & Statutory Fee Components",
        table: {
          headers: ["Component", "Applicable Statutory Charge", "Governing Rule"],
          rows: [
            ["Class-3 DSC (Directors)", "According to Government Norms", "Issued by licensed Certifying Authorities with USB e-Token per director"],
            ["SPICe+ Part A Name Fee", "According to Government Norms", "Fixed MCA application fee (allows 2 proposed names)"],
            ["MCA SPICe+ Registration", "According to Government Norms", "Based on Authorized Capital slab & small-company exemptions"],
            ["PAN & TAN Issuance", "According to Government Norms", "Auto-computed inside integrated SPICe+ application"],
            ["State Stamp Duty", "According to Government Norms", "Depends on state of Registered Office & Authorized Capital"],
          ],
        },
      },
      {
        heading: "2. Standard Setup & Compliance Scopes",
        table: {
          headers: ["Service Scope", "Timeline", "Fee Structure"],
          rows: [
            ["Private Limited Company", "7–10 Days", "According to Government Norms + Advisory Scope (based on State Stamp Duty)"],
            ["One Person Company (OPC)", "7–10 Days", "According to Government Norms + Advisory Scope (1 Director + Nominee DSC)"],
            ["LLP Registration", "7–12 Days", "According to Government Norms + Advisory Scope (incl. DPIN & LLP Agreement)"],
            ["GST + MSME Udyam", "3–7 Days", "According to Government Norms (zero statutory portal fee; advisory verification)"],
            ["EPF + ESI Registration", "3–5 Days", "According to Government Norms + Filing Scope"],
            ["Trademark Filing (TM-A)", "1–2 Days", "According to Government Norms (based on MSME/Startup vs Corporate applicant)"],
          ],
        },
      },
      {
        heading: "3. Yearly Compliance Costs to Plan For",
        bullets: [
          "Annual ROC Filings (AOC-4, MGT-7, ADT-1, INC-20A): Statutory fees & late penalties apply According to Government Norms.",
          "Statutory CA Audit & Corporate ITR: Mandatory for every Pvt Ltd & OPC; statutory tax slabs apply According to Government Norms.",
          "Director DIR-3 KYC: Mandatory annual verification before 30 Sept (late fee applies According to Government Norms).",
        ],
      },
    ],
  },
];
