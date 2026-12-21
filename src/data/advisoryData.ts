import { AdvisoryPlan, FaqGroup, PageRoute } from '../types';

export const IMAGES = {
  heroSteps: '/images/hero-steps.jpg',
  researchDesk: '/images/research-desk.jpg',
  whatsappQr: '/images/whatsapp-qr.jpg',
  upiQr:
    'https://lh3.googleusercontent.com/aida/ALJJyrBPQxTK-BkaFn8YHc_jQB-ofNEn1GQ40RQRl7I9ZEzlX1u4gtV2QTxtsLMMLnGr7aU-1zFR-ieBH-0x0tm5FEQy1GpPtc9cVMn2SYNO3lbk2gMUN3YszpZ5y3rNZKltwXFtFLkwpsGmuLA6CSGud2UQtSq9049NYUJtISfOFYsiJY82s6waDlXrTdwbcOyw73wThWMapLihTDwlUEl9GUGYRTYa6chhjpTQk4P-GjTQUg',
} as const;

export const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'about', label: 'About' },
  { route: 'services', label: 'Services' },
  { route: 'payments', label: 'Payments' },
  { route: 'faqs', label: 'Queries / FAQs' },
];

export const TRUST_METRICS = [
  { label: 'SEBI REGISTRATION', value: 'INH000014820', mono: true },
  { label: 'RESEARCH TRACK RECORD', value: '9+ Years', mono: false },
  { label: 'ACTIVE CLIENT MANDATES', value: '1,420+', mono: false },
  { label: 'TARGET RISK-REWARD', value: '1 : 2.6', mono: false },
];

export const METHODOLOGY_STEPS = [
  {
    title: 'Sector & Liquidity Filter',
    description:
      'Screen NSE 500 constituents for institutional volume, clean promoter pledging, and sector relative strength.',
  },
  {
    title: 'Fundamental Trigger',
    description:
      'Verify operating margin expansion, free-cash-flow conversion, and earnings revision catalysts before shortlisting.',
  },
  {
    title: 'Defined Risk Execution',
    description:
      'Publish clear entry ranges, hard stop-loss levels, and staged profit targets with active position monitoring.',
  },
];

export const ADVISORY_PLANS: AdvisoryPlan[] = [
  {
    id: 'positional-equity',
    category: 'CASH EQUITY',
    name: 'Positional Equity',
    priceLabel: 'INR 18,000 / qtr',
    baseAmountInr: 18000,
    billingCycle: 'Quarterly',
    description:
      'Designed for swing and positional stock investors holding trades for 15 to 45 sessions.',
    features: [
      '3–5 curated stock ideas per month',
      'Defined entry band, stop-loss & target',
      'Instant WhatsApp & email alert dispatch',
    ],
    ctaLabel: 'Proceed to Payments',
    actionType: 'payment',
  },
  {
    id: 'index-fo',
    category: 'INDEX & F&O',
    name: 'Index & F&O Hedging',
    priceLabel: 'INR 32,000 / qtr',
    baseAmountInr: 32000,
    billingCycle: 'Quarterly',
    description:
      'Structured Nifty, BankNifty, and stock futures/option spreads with defined-risk hedging rules.',
    features: [
      'Includes all Positional Equity alerts',
      'Defined-risk option spreads & adjustments',
      'Weekly derivatives open-interest brief',
    ],
    ctaLabel: 'Select F&O Mandate',
    highlighted: true,
    actionType: 'payment',
  },
  {
    id: 'hni-review',
    category: 'ANNUAL DESK',
    name: 'HNI Portfolio Review',
    priceLabel: 'INR 65,000 / yr',
    baseAmountInr: 65000,
    billingCycle: 'Annual',
    description:
      'Comprehensive annual equity research & quarterly portfolio rebalancing for larger capital pools.',
    features: [
      'Quarterly existing-holdings audit memo',
      'Direct analyst review call every quarter',
      'Full access to all equity & F&O notes',
    ],
    ctaLabel: 'Request Custom Proposal',
    actionType: 'proposal',
  },
];

export const BANK_DETAILS = {
  beneficiary: 'Absolutpoint Research Pvt. Ltd.',
  accountNumber: '50200048192734',
  ifscCode: 'HDFC0000001',
  bankName: 'HDFC BANK',
  branch: 'Nariman Point, Mumbai',
  taxNote: '18% GST extra · Invoice within 24 hrs',
  upiId: 'absolutpoint@hdfcbank',
};

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: 'regulation-risk',
    title: 'Regulation & Risk Discipline',
    items: [
      {
        id: 'assured-returns',
        question: 'Does Absolutpoint offer assured or fixed returns?',
        answer:
          'No. Equity and derivatives markets carry inherent risk. In strict compliance with SEBI guidelines, we never promise guaranteed returns. Every recommendation carries a predefined stop-loss.',
        defaultOpen: true,
      },
      {
        id: 'trade-execution',
        question: "Do you execute trades on a client's behalf?",
        answer:
          'No. We are a Research Analyst firm, not a broker or PMS. You retain 100% custody of your demat and trading account and execute orders with your preferred broker.',
      },
      {
        id: 'verify-sebi',
        question: 'How can I verify your SEBI registration?',
        answer:
          'Search registration number INH000014820 on the official SEBI Intermediaries Portal under Research Analysts.',
      },
    ],
  },
  {
    id: 'onboarding-billing',
    title: 'Onboarding, Delivery & Billing',
    items: [
      {
        id: 'call-delivery',
        question: 'How are research calls delivered?',
        answer:
          'Alerts are sent simultaneously via our verified WhatsApp desk and registered email during market hours, accompanied by a concise thesis note.',
        defaultOpen: true,
      },
      {
        id: 'kyc-mandatory',
        question: 'Is KYC mandatory before activation?',
        answer:
          'Yes. Digital PAN and KYC verification are mandatory prior to receiving active advisory alerts. Onboarding takes under 5 minutes.',
      },
      {
        id: 'refund-policy',
        question: 'What is the cancellation and refund policy?',
        answer:
          'Subscriptions may be cancelled with pro-rata refund for unused full quarters as outlined in our client agreement and SEBI fee norms.',
      },
    ],
  },
];

export const DESK_CONTACT = {
  phone: '+91 22 4890 7120',
  hours: 'Mon–Sat · 9:00 AM – 6:30 PM',
  address: '704, Maker Chambers V, Nariman Point, Mumbai 400021 · compliance@absolutpoint.in',
  sebiReg: 'INH000014820',
  bseEnlistment: '5841',
  cin: 'U67190MH2017PTC294118',
  principalOfficer: 'Arvind Deshmukh, CFA',
  complianceOfficer: 'Meera Nair',
  grievanceEmail: 'compliance@absolutpoint.in',
};
