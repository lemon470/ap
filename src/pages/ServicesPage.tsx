import React from 'react';
import { Check } from 'lucide-react';
import { ADVISORY_PLANS } from '../data/advisoryData';
import { PlanId } from '../types';
import { ProposalSection } from '../components/ProposalSection';

interface ServicesPageProps {
  selectedPlanId: PlanId;
  onSelectPlanForPayment: (planId: PlanId) => void;
  onSelectPlanForProposal: (planId: PlanId) => void;
  onSelectPlan: (planId: PlanId) => void;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

export function ServicesPage({
  selectedPlanId,
  onSelectPlanForPayment,
  onSelectPlanForProposal,
  onSelectPlan,
  nameInputRef,
}: ServicesPageProps) {
  return (
    <>
      {/* Page Header */}
      <section className="max-w-screen-2xl mx-auto px-6 lg:px-12 pt-12 pb-8 lg:pt-16">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-mono text-label-sm text-light-secondary">ADVISORY MANDATES</span>
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            Research plans structured for your capital.
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Fixed-fee subscriptions with transparent billing, zero profit-sharing, and full GST
            invoicing. Select a mandate to proceed or request a custom proposal.
          </p>
        </div>
      </section>

      {/* 3 Advisory Tiers */}
      <section className="max-w-screen-2xl mx-auto px-6 lg:px-12 pb-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {ADVISORY_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`h-full bg-light-surface-container-lowest rounded-md p-6 flex flex-col justify-between gap-6 ${
                plan.highlighted
                  ? 'border-2 border-light-primary'
                  : 'border border-light-outline-variant'
              }`}
            >
              <div className="flex flex-col gap-4">
                <header className="flex flex-col gap-2 pb-4 border-b border-light-outline-variant">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-label-sm text-light-secondary">
                      {plan.category}
                    </span>
                    {plan.highlighted && (
                      <span className="font-mono text-label-sm text-on-accent bg-accent px-2.5 py-0.5 rounded-sm">
                        PROPOSAL STANDARD
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="font-body text-title-lg text-light-on-surface">{plan.name}</h2>
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums whitespace-nowrap">
                      {plan.priceLabel}
                    </span>
                  </div>
                </header>

                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {plan.description}
                </p>

                <ul className="flex flex-col gap-2.5 pt-2">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 font-body text-body-md text-light-on-surface"
                    >
                      <Check
                        className="w-4 h-4 text-light-secondary shrink-0"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <footer>
                <button
                  type="button"
                  onClick={() =>
                    plan.actionType === 'payment'
                      ? onSelectPlanForPayment(plan.id)
                      : onSelectPlanForProposal(plan.id)
                  }
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded font-body text-label-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    plan.highlighted
                      ? 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                      : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {plan.ctaLabel}
                </button>
              </footer>
            </article>
          ))}
        </div>
      </section>

      {/* Lead Capture Form + WhatsApp QR Code */}
      <ProposalSection
        pageContext="services"
        kicker="TAILORED PROPOSAL"
        heading="Need help choosing a research tier?"
        subheading="Share your contact details and we will send a tailored service proposal with sample calls."
        submitLabel="Request Proposal Callback"
        successMessage="Thank you. Your callback request is logged with the Absolutpoint desk."
        whatsappHeading="Scan to connect on WhatsApp"
        whatsappDescription="Discuss plan suitability directly with our advisory desk."
        selectedPlanId={selectedPlanId}
        showPlanSelector={true}
        onSelectPlan={onSelectPlan}
        nameInputRef={nameInputRef}
      />
    </>
  );
}
