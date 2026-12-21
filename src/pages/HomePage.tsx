import React from 'react';
import { ShieldCheck, Shield } from 'lucide-react';
import { IMAGES, TRUST_METRICS } from '../data/advisoryData';
import { PageRoute } from '../types';
import { ResilientImage } from '../components/ResilientImage';
import { ProposalSection } from '../components/ProposalSection';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onRequestCallback: () => void;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

export function HomePage({ onNavigate, onRequestCallback, nameInputRef }: HomePageProps) {
  return (
    <>
      {/* Editorial Split Hero */}
      <section className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center gap-6">
            <span className="font-mono text-label-sm text-light-secondary">
              INSTITUTIONAL EQUITY &amp; POSITIONAL RESEARCH
            </span>

            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              Disciplined market research, built for steady compounding.
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Absolutpoint delivers SEBI-registered stock advisory and positional research mandates
              with predefined entry zones, strict stop-loss rules, and zero brokerage conflicts.
              Built to accompany your advisory proposal with complete transparency.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onRequestCallback}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Request Proposal Callback
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-label-lg hover:bg-light-surface-container-low transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Explore Research Plans
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <figure className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col">
              <ResilientImage
                src={IMAGES.heroSteps}
                alt="Architectural ascending golden-yellow steps symbolizing disciplined portfolio growth"
                fallbackType="hero"
                fallbackTitle="Stepwise Positional Conviction"
                className="w-full h-80 lg:h-full lg:min-h-96 object-cover flex-1"
              />
              <figcaption className="px-5 py-4 bg-light-surface-container-low border-t border-light-outline-variant flex items-center justify-between gap-4">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Stepwise positional conviction with defined risk limits.
                </span>
                <span className="font-mono text-label-sm text-light-secondary shrink-0">
                  EST. 2017
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Trust Metrics Strip */}
      <section className="border-y border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST_METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col gap-1 border-l-2 border-l-accent pl-4">
                <span className="font-mono text-label-sm text-light-on-surface-variant">
                  {metric.label}
                </span>
                <span
                  className={`${
                    metric.mono ? 'font-mono' : 'font-headline'
                  } text-headline-md text-light-on-surface tabular-nums`}
                >
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proposal Overview & Pillars */}
      <section className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              Why investors trust Absolutpoint
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
              Every sales proposal is backed by verifiable compliance, documented research notes,
              and direct analyst access.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="self-start md:self-auto font-body text-label-lg text-light-on-surface underline underline-offset-4 hover:text-light-secondary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Read our methodology
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-3">
            <header className="flex items-center justify-between gap-2">
              <span className="font-mono text-label-sm text-light-secondary">ZERO CONFLICT</span>
              <ShieldCheck className="w-5 h-5 text-light-on-surface" aria-hidden="true" />
            </header>
            <h3 className="font-body text-title-lg text-light-on-surface">
              Fee-Only Research Desk
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              We earn strictly from transparent advisory subscriptions—never from brokerage
              commissions, profit-sharing, or third-party distribution.
            </p>
          </article>

          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-3">
            <header className="flex items-center justify-between gap-2">
              <span className="font-mono text-label-sm text-light-secondary">RISK FIRST</span>
              <Shield className="w-5 h-5 text-light-on-surface" aria-hidden="true" />
            </header>
            <h3 className="font-body text-title-lg text-light-on-surface">
              Predefined Stop-Loss &amp; Sizing
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Every positional call specifies exact entry bands, capital allocation percentage, and
              hard invalidation levels before execution.
            </p>
          </article>
        </div>
      </section>

      {/* Lead Capture Form + WhatsApp QR Code */}
      <ProposalSection
        pageContext="home"
        kicker="PROPOSAL CALLBACK"
        heading="Request a walkthrough or sample research note"
        subheading="Leave your details below and our senior research desk will reach out within 2 business hours."
        submitLabel="Request Proposal Callback"
        successMessage="Thank you. Your callback request is logged with the Absolutpoint desk."
        whatsappHeading="Scan to connect on WhatsApp"
        whatsappDescription="Verify our official desk, request a sample positional call, or share your proposal reference."
        helperNote="Zero spam. Used strictly for proposal & KYC follow-up."
        nameInputRef={nameInputRef}
      />
    </>
  );
}
