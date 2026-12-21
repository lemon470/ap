export type PageRoute = 'home' | 'about' | 'services' | 'payments' | 'faqs';

export type PlanId = 'positional-equity' | 'index-fo' | 'hni-review';

export interface AdvisoryPlan {
  id: PlanId;
  category: string;
  name: string;
  priceLabel: string;
  baseAmountInr: number;
  billingCycle: string;
  description: string;
  features: string[];
  ctaLabel: string;
  highlighted?: boolean;
  actionType: 'payment' | 'proposal';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface FaqGroup {
  id: string;
  title: string;
  items: FaqItem[];
}

export interface LeadSubmission {
  id: string;
  referenceCode: string;
  fullName: string;
  mobile: string;
  email: string;
  pageContext: PageRoute;
  selectedPlanName?: string;
  utrReference?: string;
  submittedAt: string;
}
