import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_GROUPS } from '../data/advisoryData';
import { ProposalSection } from '../components/ProposalSection';

interface FaqsPageProps {
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

export function FaqsPage({ nameInputRef }: FaqsPageProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const group of FAQ_GROUPS) {
      for (const item of group.items) {
        if (item.defaultOpen) {
          initial[item.id] = true;
        }
      }
    }
    return initial;
  });

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* Page Header */}
      <section className="max-w-screen-2xl mx-auto px-6 lg:px-12 pt-12 pb-8 lg:pt-16">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-mono text-label-sm text-light-secondary">DUE DILIGENCE</span>
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            Queries &amp; Frequently Asked Questions.
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Direct answers on SEBI compliance, risk management, research delivery, and billing
            before you approve a proposal.
          </p>
        </div>
      </section>

      {/* FAQ Accordion Groups */}
      <section className="max-w-screen-2xl mx-auto px-6 lg:px-12 pb-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {FAQ_GROUPS.map((group) => (
            <div key={group.id} className="lg:col-span-6 flex flex-col gap-4">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                {group.title}
              </h2>
              <div className="flex-1 flex flex-col divide-y divide-light-outline-variant bg-light-surface-container-lowest border border-light-outline-variant rounded-md">
                {group.items.map((item) => {
                  const isOpen = Boolean(openIds[item.id]);
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleItem(item.id)}
                        className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer hover:bg-light-surface-container-low transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-light-primary"
                      >
                        <span className="font-body text-title-lg text-light-on-surface">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-light-on-surface shrink-0 transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1">
                          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                            {item.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lead Capture Form + WhatsApp QR Code */}
      <ProposalSection
        pageContext="faqs"
        kicker="ASK A QUESTION"
        heading="Have a specific due-diligence query?"
        subheading="Leave your contact details and our compliance or research desk will respond promptly."
        submitLabel="Request Query Callback"
        successMessage="Thank you. Your query has been logged with the Absolutpoint desk."
        whatsappHeading="Ask directly on WhatsApp"
        whatsappDescription="Scan to connect with our compliance & advisory support desk."
        nameInputRef={nameInputRef}
      />
    </>
  );
}
