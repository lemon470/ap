import React, { useState, useEffect } from 'react';
import { Mail, CheckCircle2, AlertCircle } from 'lucide-react';
import { ADVISORY_PLANS, DESK_CONTACT, IMAGES } from '../data/advisoryData';
import { LeadSubmission, PageRoute, PlanId } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProposalSectionProps {
  pageContext: PageRoute;
  kicker: string;
  heading: string;
  subheading: string;
  submitLabel: string;
  successMessage: string;
  whatsappHeading: string;
  whatsappDescription: string;
  helperNote?: string;
  selectedPlanId?: PlanId | null;
  showPlanSelector?: boolean;
  showUtrField?: boolean;
  onSelectPlan?: (planId: PlanId) => void;
  nameInputRef?: React.RefObject<HTMLInputElement | null>;
}

const STORAGE_KEY = 'absolutpoint_lead_submissions';

export function ProposalSection({
  pageContext,
  kicker,
  heading,
  subheading,
  submitLabel,
  successMessage,
  whatsappHeading,
  whatsappDescription,
  helperNote,
  selectedPlanId,
  showPlanSelector = false,
  showUtrField = false,
  onSelectPlan,
  nameInputRef,
}: ProposalSectionProps) {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [utrReference, setUtrReference] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<LeadSubmission | null>(null);

  useEffect(() => {
    setErrorMsg(null);
  }, [pageContext]);

  const selectedPlan = ADVISORY_PLANS.find((p) => p.id === selectedPlanId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedMobile = mobile.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    const digitsOnly = trimmedMobile.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setErrorMsg(null);
    const refCode = `AP-${Math.floor(100000 + Math.random() * 900000)}`;
    const record: LeadSubmission = {
      id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}`,
      referenceCode: refCode,
      fullName: trimmedName,
      mobile: trimmedMobile,
      email: trimmedEmail,
      pageContext,
      selectedPlanName: selectedPlan?.name,
      utrReference: utrReference.trim() || undefined,
      submittedAt: new Date().toISOString(),
    };

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing: LeadSubmission[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 20)));
    } catch {
      // Ignore storage quota errors gracefully
    }

    setSubmittedRecord(record);
    setFullName('');
    setMobile('');
    setEmail('');
    setUtrReference('');
  };

  return (
    <section
      id="proposal-form"
      className="border-t border-light-outline-variant bg-light-surface-container-low"
    >
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Lead Capture Form */}
          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 lg:p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-label-sm text-light-secondary">{kicker}</span>
              <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
                {heading}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">{subheading}</p>
            </div>

            {showPlanSelector && onSelectPlan && (
              <div className="flex flex-col gap-2">
                <span className="font-body text-label-lg text-light-on-surface">
                  Advisory Mandate
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {ADVISORY_PLANS.map((plan) => {
                    const active = selectedPlanId === plan.id;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => onSelectPlan(plan.id)}
                        className={`px-3 py-2.5 rounded border text-left transition-colors duration-150 cursor-pointer ${
                          active
                            ? 'bg-light-primary text-light-on-primary border-light-primary'
                            : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:bg-light-surface-container'
                        }`}
                      >
                        <div className="font-body text-label-lg leading-tight truncate">
                          {plan.name}
                        </div>
                        <div
                          className={`font-mono text-label-sm mt-0.5 tabular-nums ${
                            active ? 'text-accent' : 'text-light-on-surface-variant'
                          }`}
                        >
                          {plan.priceLabel}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
              <label className="flex flex-col gap-1.5 w-full">
                <span className="font-body text-label-lg text-light-on-surface">Full Name</span>
                <input
                  ref={nameInputRef}
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Rajesh Kulkarni"
                  className="w-full px-4 py-3 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5 w-full">
                  <span className="font-body text-label-lg text-light-on-surface">
                    Mobile Number
                  </span>
                  <input
                    type="tel"
                    required
                    inputMode="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+91 98200 12345"
                    className="w-full px-4 py-3 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5 w-full">
                  <span className="font-body text-label-lg text-light-on-surface">
                    Email Address
                  </span>
                  <div className="relative flex items-center">
                    <Mail
                      className="w-5 h-5 text-light-on-surface-variant absolute left-3 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="email"
                      required
                      inputMode="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.in"
                      className="w-full pl-10 pr-4 py-3 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                    />
                  </div>
                </label>
              </div>

              {showUtrField && (
                <label className="flex flex-col gap-1.5 w-full">
                  <span className="font-body text-label-lg text-light-on-surface">
                    UTR / Transaction Reference (Optional)
                  </span>
                  <input
                    type="text"
                    value={utrReference}
                    onChange={(e) => setUtrReference(e.target.value)}
                    placeholder="e.g., HDFC429108374612 (if transfer already completed)"
                    className="w-full px-4 py-3 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-mono text-mono-md tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 rounded bg-light-surface-container-low border border-error text-light-on-surface flex items-center gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-error shrink-0" aria-hidden="true" />
                  <span className="font-body text-body-md">{errorMsg}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  {submitLabel}
                </button>
                {helperNote && (
                  <span className="font-body text-label-sm text-light-on-surface-variant">
                    {helperNote}
                  </span>
                )}
              </div>

              {submittedRecord && (
                <div
                  role="status"
                  className="p-4 rounded bg-light-surface-container-low border border-success text-light-on-surface flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex flex-col gap-1">
                    <span className="font-body text-body-md">{successMessage}</span>
                    <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                      Reference: {submittedRecord.referenceCode}
                      {submittedRecord.selectedPlanName
                        ? ` · Mandate: ${submittedRecord.selectedPlanName}`
                        : ''}
                    </span>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* WhatsApp QR Code Card */}
          <aside className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 lg:p-8 flex flex-col items-center text-center gap-5">
            <div className="w-full flex items-center justify-between pb-4 border-b border-light-outline-variant">
              <span className="font-mono text-label-sm text-light-on-surface">
                VERIFIED WHATSAPP DESK
              </span>
              <span className="font-mono text-label-sm text-success">ACTIVE</span>
            </div>

            <div className="p-3 bg-light-surface-container-lowest border border-light-outline-variant rounded">
              <ResilientImage
                src={IMAGES.whatsappQr}
                alt="Scan QR code to message Absolutpoint on WhatsApp"
                fallbackType="qr"
                fallbackTitle="WhatsApp QR · +91 22 4890 7120"
                className="w-44 h-44 object-contain"
              />
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="font-headline text-headline-md text-light-on-surface">
                {whatsappHeading}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {whatsappDescription}
              </p>
            </div>

            <div className="w-full pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                {DESK_CONTACT.phone}
              </span>
              <span className="font-body text-label-sm text-light-on-surface-variant">
                {DESK_CONTACT.hours}
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
