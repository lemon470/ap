import React, { useState } from 'react';
import { Info, Copy, Check } from 'lucide-react';
import { ADVISORY_PLANS, BANK_DETAILS, IMAGES } from '../data/advisoryData';
import { PlanId } from '../types';
import { ResilientImage } from '../components/ResilientImage';
import { ProposalSection } from '../components/ProposalSection';

interface PaymentsPageProps {
  selectedPlanId: PlanId;
  onSelectPlan: (planId: PlanId) => void;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

export function PaymentsPage({
  selectedPlanId,
  onSelectPlan,
  nameInputRef,
}: PaymentsPageProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (value: string, key: string) => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(value);
      }
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1500);
    } catch {
      // Clipboard blocked in restricted context; show brief visual feedback regardless
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1500);
    }
  };

  const activePlan = ADVISORY_PLANS.find((p) => p.id === selectedPlanId) || ADVISORY_PLANS[1];
  const gstAmount = Math.round(activePlan.baseAmountInr * 0.18);
  const totalAmount = activePlan.baseAmountInr + gstAmount;

  const formatInr = (amount: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <>
      {/* Page Header + Verification Notice */}
      <section className="max-w-screen-2xl mx-auto px-6 lg:px-12 pt-12 pb-8 lg:pt-16">
        <div className="flex flex-col gap-4 max-w-3xl">
          <span className="font-mono text-label-sm text-light-secondary">
            VERIFIED PAYMENT CHANNELS
          </span>
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            Corporate fee remittance &amp; onboarding.
          </h1>
          <div className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-start gap-3">
            <Info className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
            <p className="font-body text-body-md text-light-on-surface">
              Absolutpoint accepts advisory fees strictly in our registered corporate current
              account or verified merchant UPI ID below. We never accept cash or transfers to
              individual bank accounts.
            </p>
          </div>
        </div>
      </section>

      {/* Bank Transfer & UPI QR */}
      <section className="max-w-screen-2xl mx-auto px-6 lg:px-12 pb-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Corporate Bank Details */}
          <article className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 lg:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-5">
              <header className="flex items-center justify-between gap-4 pb-4 border-b border-light-outline-variant">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-label-sm text-light-secondary">
                    NEFT / RTGS / IMPS
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    Corporate Current Account
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded bg-light-surface-container font-mono text-label-sm text-light-on-surface whitespace-nowrap shrink-0">
                  {BANK_DETAILS.bankName}
                </span>
              </header>

              <dl className="flex flex-col divide-y divide-light-outline-variant">
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="font-body text-body-md text-light-on-surface-variant">
                    Beneficiary Name
                  </dt>
                  <dd className="font-body text-body-md text-light-on-surface font-bold text-right">
                    {BANK_DETAILS.beneficiary}
                  </dd>
                </div>

                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="font-body text-body-md text-light-on-surface-variant">
                    Account Number
                  </dt>
                  <dd className="flex items-center gap-2">
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                      {BANK_DETAILS.accountNumber}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(BANK_DETAILS.accountNumber, 'account')}
                      aria-label="Copy Account Number"
                      className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 cursor-pointer"
                    >
                      {copiedKey === 'account' ? (
                        <Check className="w-4 h-4 text-success" aria-hidden="true" />
                      ) : (
                        <Copy className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </dd>
                </div>

                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="font-body text-body-md text-light-on-surface-variant">
                    IFSC Code
                  </dt>
                  <dd className="flex items-center gap-2">
                    <span className="font-mono text-mono-md text-light-on-surface">
                      {BANK_DETAILS.ifscCode}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(BANK_DETAILS.ifscCode, 'ifsc')}
                      aria-label="Copy IFSC Code"
                      className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 cursor-pointer"
                    >
                      {copiedKey === 'ifsc' ? (
                        <Check className="w-4 h-4 text-success" aria-hidden="true" />
                      ) : (
                        <Copy className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </dd>
                </div>

                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="font-body text-body-md text-light-on-surface-variant">Branch</dt>
                  <dd className="font-body text-body-md text-light-on-surface text-right">
                    {BANK_DETAILS.branch}
                  </dd>
                </div>

                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="font-body text-body-md text-light-on-surface-variant">
                    Tax &amp; Invoicing
                  </dt>
                  <dd className="font-body text-body-md text-light-on-surface text-right">
                    {BANK_DETAILS.taxNote}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Mandate Fee Calculator Summary */}
            <div className="p-4 rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-label-sm text-light-secondary">
                  SELECTED MANDATE TOTAL (INCL. 18% GST)
                </span>
                <span className="font-body text-body-md text-light-on-surface">
                  {activePlan.name} ({activePlan.billingCycle}) · Base {formatInr(activePlan.baseAmountInr)} + GST {formatInr(gstAmount)}
                </span>
              </div>
              <span className="font-mono text-title-lg text-light-on-surface tabular-nums whitespace-nowrap">
                {formatInr(totalAmount)}
              </span>
            </div>
          </article>

          {/* UPI QR Card */}
          <article className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 lg:p-8 flex flex-col items-center text-center justify-between gap-5">
            <div className="w-full flex items-center justify-between pb-4 border-b border-light-outline-variant">
              <span className="font-mono text-label-sm text-light-secondary">INSTANT UPI</span>
              <span className="font-mono text-label-sm text-success">VERIFIED MERCHANT</span>
            </div>

            <div className="p-3 bg-light-surface-container-lowest border border-light-outline-variant rounded">
              <ResilientImage
                src={IMAGES.upiQr}
                alt="Absolutpoint corporate UPI QR code"
                fallbackType="qr"
                fallbackTitle={BANK_DETAILS.upiId}
                className="w-44 h-44 object-contain"
              />
            </div>

            <div className="flex flex-col items-center gap-2 w-full">
              <div className="flex items-center gap-2 px-4 py-2 rounded bg-light-surface-container-low border border-light-outline-variant">
                <span className="font-mono text-mono-md text-light-on-surface">
                  {BANK_DETAILS.upiId}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(BANK_DETAILS.upiId, 'upi')}
                  aria-label="Copy UPI ID"
                  className="inline-flex items-center justify-center w-7 h-7 rounded hover:bg-light-surface-container text-light-on-surface transition-colors cursor-pointer"
                >
                  {copiedKey === 'upi' ? (
                    <Check className="w-4 h-4 text-success" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {copiedKey && (
                <span role="status" className="font-mono text-label-sm text-success">
                  Copied to clipboard
                </span>
              )}
              <p className="font-body text-body-md text-light-on-surface-variant">
                After transfer, share your UTR reference below or on WhatsApp to activate KYC
                &amp; alerts.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Lead Capture / Payment Confirmation Form + WhatsApp QR */}
      <ProposalSection
        pageContext="payments"
        kicker="ONBOARDING & CONFIRMATION"
        heading="Confirm payment or request billing help"
        subheading="Submit your details to receive your GST invoice and KYC onboarding link."
        submitLabel="Submit Onboarding Request"
        successMessage="Thank you. Our onboarding desk will verify and send your KYC & invoice link."
        whatsappHeading="Share UTR on WhatsApp"
        whatsappDescription="Scan to send your payment screenshot for immediate activation."
        selectedPlanId={selectedPlanId}
        showPlanSelector={true}
        showUtrField={true}
        onSelectPlan={onSelectPlan}
        nameInputRef={nameInputRef}
      />
    </>
  );
}
