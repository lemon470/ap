import React from 'react';
import { DESK_CONTACT, IMAGES, METHODOLOGY_STEPS } from '../data/advisoryData';
import { ResilientImage } from '../components/ResilientImage';
import { ProposalSection } from '../components/ProposalSection';

interface AboutPageProps {
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

export function AboutPage({ nameInputRef }: AboutPageProps) {
  return (
    <>
      {/* Page Header + Editorial Story */}
      <section className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-5">
            <span className="font-mono text-label-sm text-light-secondary">ABOUT ABSOLUTPOINT</span>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              Independent research, free from brokerage conflict.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Founded in 2017 in Mumbai, Absolutpoint was built on a simple premise: active
              positional traders deserve institutional-grade equity screening without hidden
              commissions or volume-driven churn.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Our research desk combines quarterly earnings momentum, balance-sheet quality checks,
              and weekly price-structure confirmation before publishing any call.
            </p>
          </div>

          <div className="lg:col-span-6 flex">
            <figure className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col">
              <ResilientImage
                src={IMAGES.researchDesk}
                alt="Absolutpoint equity research desk in Nariman Point, Mumbai"
                fallbackType="desk"
                fallbackTitle="Nariman Point Research Desk, Mumbai"
                className="w-full h-80 lg:h-full object-cover flex-1"
              />
              <figcaption className="px-5 py-3.5 bg-light-surface-container-low border-t border-light-outline-variant flex items-center justify-between gap-4">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Nariman Point Research Desk, Mumbai
                </span>
                <span className="font-mono text-label-sm text-light-on-surface shrink-0">
                  NISM-XV CERTIFIED
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Three-Stage Research Process */}
      <section className="border-y border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
          <div className="flex flex-col gap-2 mb-8">
            <span className="font-mono text-label-sm text-light-secondary">METHODOLOGY</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              How every call is vetted
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {METHODOLOGY_STEPS.map((step, index) => (
              <article
                key={step.title}
                className="bg-light-surface-container-low border border-light-outline-variant border-t-4 border-t-accent rounded-md p-6 flex flex-col gap-3"
              >
                <span className="font-mono text-label-sm text-light-secondary tabular-nums">
                  0{index + 1}. STAGE
                </span>
                <h3 className="font-body text-title-lg text-light-on-surface">{step.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Regulatory & Leadership Credentials */}
      <section className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="flex flex-col gap-2 mb-8">
          <span className="font-mono text-label-sm text-light-secondary">
            GOVERNANCE &amp; COMPLIANCE
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            Verified regulatory standing
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant">
              <span className="font-body text-title-lg text-light-on-surface">
                Registration Details
              </span>
              <span className="font-mono text-label-sm text-success">ACTIVE</span>
            </div>
            <dl className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-4">
                <dt className="font-body text-body-md text-light-on-surface-variant">
                  SEBI Research Analyst
                </dt>
                <dd className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  {DESK_CONTACT.sebiReg}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="font-body text-body-md text-light-on-surface-variant">
                  BSE Enlistment ID
                </dt>
                <dd className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  {DESK_CONTACT.bseEnlistment}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="font-body text-body-md text-light-on-surface-variant">CIN</dt>
                <dd className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  {DESK_CONTACT.cin}
                </dd>
              </div>
            </dl>
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant">
              <span className="font-body text-title-lg text-light-on-surface">
                Principal &amp; Compliance Desk
              </span>
              <span className="font-mono text-label-sm text-light-secondary">MUMBAI</span>
            </div>
            <dl className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-4">
                <dt className="font-body text-body-md text-light-on-surface-variant">
                  Principal Officer
                </dt>
                <dd className="font-body text-body-md text-light-on-surface font-bold">
                  {DESK_CONTACT.principalOfficer}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="font-body text-body-md text-light-on-surface-variant">
                  Compliance Officer
                </dt>
                <dd className="font-body text-body-md text-light-on-surface font-bold">
                  {DESK_CONTACT.complianceOfficer}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="font-body text-body-md text-light-on-surface-variant">
                  Grievance Email
                </dt>
                <dd className="font-mono text-mono-md text-light-on-surface">
                  {DESK_CONTACT.grievanceEmail}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Lead Capture Form + WhatsApp QR Code */}
      <ProposalSection
        pageContext="about"
        kicker="SPEAK WITH AN ANALYST"
        heading="Request a proposal walkthrough"
        subheading="Verify our credentials or request past quarterly research performance reports."
        submitLabel="Request Proposal Callback"
        successMessage="Thank you. Your callback request is logged with the Absolutpoint desk."
        whatsappHeading="Scan to connect on WhatsApp"
        whatsappDescription="Instant verification and sample research report delivery."
        nameInputRef={nameInputRef}
      />
    </>
  );
}
