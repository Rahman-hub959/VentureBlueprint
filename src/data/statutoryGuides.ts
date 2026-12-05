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
      "What the PF Act is, when 20+ employee mandatory coverage kicks in, exact 12% + 12% employer/employee contribution split, and required registration documents.",
    highlights: ["20+ Staff Mandatory", "12% + 13% Split", "15th Monthly ECR"],
    callout: {
      title: "Monthly Filing Deadline & Tax Advantage",
      text: "Monthly ECR must be filed and paid by the 15th of every following month. Employer PF contributions are 100% deductible business expenses.",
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
          headers: ["Parameter", "Statutory Rule / Threshold"],
          rows: [
            ["Mandatory Headcount", "Any establishment employing 20 or more persons (permanent or contractual)."],
            ["Wage Ceiling", "Mandatory for employees drawing Basic + DA up to ₹15,000/month; optional above ₹15,000."],
            ["Voluntary Coverage", "Startups with <20 employees can opt in voluntarily via SPICe+ AGILE-PRO-S or Shram Suvidha."],
            ["Once Covered Rule", "Once covered under EPF, compliance continues even if staff strength later drops below 20."],
          ],
        },
      },
      {
        heading: "3. Contribution Split (Employee vs Employer)",
        table: {
          headers: ["Component", "Employee Share", "Employer Share", "Purpose"],
          rows: [
            ["EPF Account", "12.00%", "3.67%", "Employee's PF Savings Account (tax-free interest)"],
            ["EPS (Pension)", "0.00%", "8.33%", "Employee Pension Scheme (capped at ₹15,000 wage)"],
            ["EDLI (Life Cover)", "0.00%", "0.50%", "Group life insurance up to ₹7 Lakhs"],
            ["Admin Charges", "0.00%", "0.50%", "EPFO statutory admin fee (min ₹500/month)"],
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
      "Practical uses of ESI for both employers and employees—cashless medical cover, 26-week paid maternity relief, sickness cash benefits, and ₹21,000 wage rules.",
    highlights: ["10+ Staff Threshold", "₹21,000 Wage Limit", "3.25% + 0.75% Split"],
    callout: {
      title: "CorpSetu Advisory Tip: Tender Readiness",
      text: "Registering both EPFO & ESIC at incorporation via SPICe+ keeps your company tender-ready for enterprise and government contracts.",
    },
    sections: [
      {
        heading: "1. Why ESI Exists & Its Practical Uses",
        paragraphs: [
          "The ESI Act, 1948 provides cashless healthcare and social insurance for workers and their dependents. For employers, it transfers unpredictable hospitalization, maternity pay, and workplace injury liabilities onto the ESIC statutory fund for a nominal 3.25% contribution.",
        ],
      },
      {
        heading: "2. Key Uses & Benefits Under ESIC",
        table: {
          headers: ["Benefit", "Employee & Employer Coverage"],
          rows: [
            ["Full Medical Care", "100% cashless OPD, specialist care, diagnostics & hospitalization for employee + family from Day 1 (no cost cap)."],
            ["Sickness Cash Benefit", "70% of daily wages paid in cash for up to 91 days/year during certified illness."],
            ["Maternity Benefit", "100% wages paid for up to 26 weeks directly by ESIC — relieving small employers of payroll burden."],
            ["Disablement & Pension", "90% wage pension for employment injury disability or fatal accident + ₹15,000 funeral expense."],
          ],
        },
      },
      {
        heading: "3. Thresholds & Contribution Rates",
        table: {
          headers: ["Rule / Field", "Statutory Provision"],
          rows: [
            ["Employee Threshold", "10 or more employees (20 in select states/shops)."],
            ["Gross Wage Ceiling", "Employees earning gross wages up to ₹21,000/month (₹25,000 for PwD)."],
            ["Contribution Rates", "Employer: 3.25% | Employee: 0.75% (Total 4.00% of gross wages)."],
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
      text: "File Commencement of Business (Form INC-20A) within 180 days of incorporation after depositing share subscription capital to avoid ₹50,000+ ROC penalties.",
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
            ["Step 5: AGILE-PRO-S", "Link GSTIN, EPFO, ESIC, PTax & Bank Account in INC-35 + Stamp Duty.", "Single-window filing"],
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
          "Capital Structure: Authorized & Paid-up Share Capital split (e.g., ₹1,00,000 = 10,000 shares @ ₹10).",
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
      text: "Choose OPC for solo control and limited liability without a co-founder; choose Private Limited if you plan to raise VC/angel capital or issue ESOPs.",
    },
    sections: [
      {
        heading: "1. Single Company (OPC) Eligibility & Director Rules",
        table: {
          headers: ["Rule", "Statutory Provision (Companies Act, 2013)"],
          rows: [
            ["Shareholder / Member", "1 natural person who is an Indian Citizen & Resident in India (≥120 days stay in previous FY)."],
            ["Board of Directors", "Minimum 1 Director (the founder); up to 15 directors can be appointed without adding shareholders."],
            ["Mandatory Nominee", "1 Nominee must be appointed in Form INC-3 to inherit membership in case of death/incapacity."],
            ["1-OPC Limit", "An individual cannot form or be nominee in more than 1 OPC simultaneously."],
            ["Voluntary Conversion", "Can convert to Private Limited anytime (earlier 2-year / ₹50L capital lock-ins removed by MCA)."],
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
            ["Board Meetings", "1 per half-year (if single director)", "Minimum 4 Board Meetings per year"],
            ["Annual ROC Filings", "AOC-4, MGT-7A (Cash Flow exempt)", "AOC-4, MGT-7, Statutory Audit, ADT-1"],
          ],
        },
      },
      {
        heading: "3. Mandatory Director Compliances",
        bullets: [
          "DIR-3 KYC: Annual DIN verification before 30th September (₹5,000 penalty per DIN if missed).",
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
      "Transparent breakdown of Government MCA fees, State Stamp Duty variations, DSC & PAN/TAN costs, market setup benchmarks, and yearly CA/CS compliance costs.",
    highlights: ["Zero MCA Fee ≤ ₹15L", "State Stamp Duty Breakdown", "Annual Budget Guide"],
    callout: {
      title: "Need an Exact State-Wise Fee Breakup?",
      text: "State Stamp Duty varies from ₹1,500 (Delhi) to ₹10,000+ (Maharashtra/Kerala). Use CorpSetu's Fee Estimator or book a free CA/CS review for an exact quote.",
    },
    sections: [
      {
        heading: "1. Direct Government & Statutory Fees (₹1L Capital)",
        table: {
          headers: ["Component", "Govt / Statutory Cost", "Notes"],
          rows: [
            ["Class-3 DSC (2 Directors)", "₹1,500 – ₹3,000", "Includes USB e-Token + 2-year validity"],
            ["SPICe+ Part A Name Fee", "₹1,000", "Fixed MCA fee (up to 2 proposed names)"],
            ["MCA SPICe+ Registration", "₹0 (for capital ≤ ₹15L)", "ROC fee waived for small capital; Stamp Duty applies"],
            ["PAN & TAN Issuance", "₹143", "₹66 PAN + ₹77 TAN integrated inside SPICe+"],
            ["State Stamp Duty", "₹1,200 – ₹10,000+", "Depends on state of Registered Office & capital"],
          ],
        },
      },
      {
        heading: "2. Indicative Market Setup Packages",
        table: {
          headers: ["Service Scope", "Timeline", "Indicative All-Inclusive Benchmark"],
          rows: [
            ["Private Limited Company", "7–10 Days", "₹6,999 – ₹12,999 (varies by state stamp duty)"],
            ["One Person Company (OPC)", "7–10 Days", "₹5,999 – ₹9,999 (1 Director + Nominee DSC)"],
            ["LLP Registration", "7–12 Days", "₹5,499 – ₹8,999 (incl. DPIN & LLP Agreement)"],
            ["GST + MSME Udyam", "3–7 Days", "₹1,499 – ₹2,999 (zero govt fee)"],
            ["EPF + ESI Registration", "3–5 Days", "₹2,499 – ₹4,500 (combined employer codes)"],
            ["Trademark Filing (TM-A)", "1–2 Days", "₹4,500 Govt Fee (MSME) + ₹2,500–₹4,000 Prof. Fee"],
          ],
        },
      },
      {
        heading: "3. Yearly Compliance Costs to Plan For",
        bullets: [
          "Annual ROC Filings (AOC-4, MGT-7, ADT-1, INC-20A): ₹8,000 – ₹18,000/year.",
          "Statutory CA Audit & Corporate ITR: ₹10,000 – ₹25,000/year for early-stage companies.",
          "Director DIR-3 KYC: ₹500 – ₹1,000 per director annually.",
        ],
      },
    ],
  },
];
