import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, ArrowRight, RotateCcw } from 'lucide-react';
import {
  AWARD_CATEGORIES,
  EDITORIAL_IMAGES,
  SPECIAL_JURY_HONORS,
} from '../data/summitData';
import {
  generateSubmissionReference,
  validateInquiryForm,
  type InquiryFormValues,
  type InquiryType,
} from '../utils/summitLogic';
import { ResilientImage } from './ResilientImage';

const INQUIRY_TYPES: InquiryType[] = [
  'Delegate Pass',
  'Award Nomination',
  'Partner With Us',
  'Media / Speaker',
];

const ALL_AWARD_OPTIONS = [
  ...AWARD_CATEGORIES.map((c) => c.title),
  ...SPECIAL_JURY_HONORS.map((h) => `${h.title} (Special Jury Honor)`),
];

export interface SubmittedRecord {
  referenceId: string;
  inquiryType: InquiryType;
  fullName: string;
  organisation: string;
  awardCategory?: string;
}

interface ContactSectionProps {
  selectedInquiryType: InquiryType;
  selectedAwardCategory: string;
  onInquiryTypeChange: (type: InquiryType) => void;
  onAwardCategoryChange: (category: string) => void;
}

export function ContactSection({
  selectedInquiryType,
  selectedAwardCategory,
  onInquiryTypeChange,
  onAwardCategoryChange,
}: ContactSectionProps) {
  const [formValues, setFormValues] = useState<InquiryFormValues>({
    inquiryType: selectedInquiryType,
    fullName: '',
    email: '',
    phone: '',
    organisation: '',
    designation: '',
    awardCategory: selectedAwardCategory,
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormValues, string>>>({});
  const [submissions, setSubmissions] = useState<SubmittedRecord[]>([]);
  const [latestReceipt, setLatestReceipt] = useState<SubmittedRecord | null>(null);

  useEffect(() => {
    setFormValues((prev) => ({
      ...prev,
      inquiryType: selectedInquiryType,
      awardCategory: selectedAwardCategory || prev.awardCategory,
    }));
    setLatestReceipt(null);
  }, [selectedInquiryType, selectedAwardCategory]);

  const updateField = <K extends keyof InquiryFormValues>(
    key: K,
    value: InquiryFormValues[K]
  ) => {
    setFormValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleInquirySelect = (type: InquiryType) => {
    onInquiryTypeChange(type);
    updateField('inquiryType', type);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateInquiryForm(formValues);
    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    const nextSeq = submissions.length + 1;
    const referenceId = generateSubmissionReference(formValues.inquiryType, nextSeq);
    const record: SubmittedRecord = {
      referenceId,
      inquiryType: formValues.inquiryType,
      fullName: formValues.fullName.trim(),
      organisation: formValues.organisation.trim(),
      awardCategory:
        formValues.inquiryType === 'Award Nomination'
          ? formValues.awardCategory
          : undefined,
    };

    setSubmissions((prev) => [record, ...prev]);
    setLatestReceipt(record);
    setErrors({});
  };

  const handleResetForm = () => {
    setLatestReceipt(null);
    setFormValues({
      inquiryType: selectedInquiryType,
      fullName: '',
      email: '',
      phone: '',
      organisation: '',
      designation: '',
      awardCategory: '',
      message: '',
    });
    onAwardCategoryChange('');
    setErrors({});
  };

  return (
    <section
      id="register"
      className="bg-[#FAF8F5] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Visual New Delhi Venue Card + Essential Event Details */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#87582A]">
                Summit Secretariat · New Delhi
              </p>
              <h2 className="font-display text-balance mt-2.5 text-[clamp(2rem,3.4vw,3.15rem)] font-semibold leading-[1.08] text-[#18130E]">
                Join India&apos;s Health First Summit
              </h2>
            </div>

            <div className="relative overflow-hidden rounded-xl bg-[#15110D]">
              <ResilientImage
                src={EDITORIAL_IMAGES.newDelhiDusk}
                alt="Lutyens New Delhi sandstone boulevard illuminated at dusk"
                fallbackTitle="New Delhi · 2026"
                className="aspect-[16/10] w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#15110D]/90 via-[#15110D]/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-[11px] font-semibold tracking-wider text-[#D6A570]">
                  Full-Day Summit &amp; Awards · 2026
                </p>
                <p className="font-display mt-0.5 text-2xl font-semibold">New Delhi, India</p>
                <p className="mt-1 text-xs text-white/80">
                  Herbalife Presents · Times Network &amp; Times Influence · Process Partner EY
                </p>
              </div>
            </div>

            {submissions.length > 0 && (
              <div
                data-testid="submitted-inquiries-summary"
                className="rounded-xl border border-[#A7713A]/35 bg-white p-5"
              >
                <p className="tabular-nums text-xs font-semibold text-[#87582A]">
                  Submitted in this session ({submissions.length})
                </p>
                <ul className="mt-3 space-y-2">
                  {submissions.map((item) => (
                    <li
                      key={item.referenceId}
                      className="flex items-center justify-between gap-3 border-b border-[#F2ECE4] pb-2 text-xs last:border-b-0 last:pb-0"
                    >
                      <span className="truncate font-medium text-[#18130E]">
                        {item.fullName} · {item.inquiryType}
                      </span>
                      <span className="tabular-nums shrink-0 font-semibold text-[#87582A]">
                        {item.referenceId}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Functional Validated Form */}
          <div className="rounded-xl border border-[#E4DACD] bg-white p-6 sm:p-8 lg:col-span-7 lg:p-9">
            {latestReceipt ? (
              <div
                role="status"
                data-testid="form-confirmation"
                className="flex flex-col items-start py-2"
              >
                <CheckCircle2 className="h-10 w-10 text-[#87582A]" aria-hidden="true" />
                <p className="mt-4 text-xs font-semibold tracking-wider text-[#87582A]">
                  Submission Confirmed
                </p>
                <h3 className="font-display mt-1.5 text-3xl font-semibold text-[#18130E]">
                  Thank you, {latestReceipt.fullName}
                </h3>
                <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#594D42]">
                  Your <strong className="font-semibold text-[#18130E]">{latestReceipt.inquiryType}</strong>{' '}
                  request for <strong className="font-semibold text-[#18130E]">{latestReceipt.organisation}</strong>{' '}
                  has been registered with the Times Network Healthverse Secretariat.
                </p>

                <dl className="mt-6 w-full divide-y divide-[#ECE4DA] rounded-lg border border-[#E4DACD] bg-[#FAF8F5] px-5 py-1.5">
                  <div className="flex items-center justify-between py-3 text-xs">
                    <dt className="text-[#594D42]">Reference Code</dt>
                    <dd className="tabular-nums font-bold text-[#87582A]">
                      {latestReceipt.referenceId}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3 text-xs">
                    <dt className="text-[#594D42]">Track</dt>
                    <dd className="font-semibold text-[#18130E]">{latestReceipt.inquiryType}</dd>
                  </div>
                  {latestReceipt.awardCategory && (
                    <div className="flex items-center justify-between gap-4 py-3 text-xs">
                      <dt className="shrink-0 text-[#594D42]">Award Category</dt>
                      <dd className="text-right font-semibold text-[#18130E]">
                        {latestReceipt.awardCategory}
                      </dd>
                    </div>
                  )}
                </dl>

                <button
                  type="button"
                  onClick={handleResetForm}
                  className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#A7713A] px-5 py-2.5 text-xs font-semibold text-[#87582A] transition-colors hover:bg-[#A7713A] hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#87582A]">
                    Select Purpose of Inquiry
                  </p>
                  <div
                    role="group"
                    aria-label="Purpose of Inquiry"
                    className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4"
                  >
                    {INQUIRY_TYPES.map((type) => {
                      const active = formValues.inquiryType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => handleInquirySelect(type)}
                          aria-pressed={active}
                          className={`cursor-pointer whitespace-nowrap rounded-md border px-3 py-2.5 text-xs font-semibold transition-colors duration-150 ${
                            active
                              ? 'border-[#15110D] bg-[#15110D] text-white'
                              : 'border-[#DCD0C1] bg-[#FAF8F5] text-[#3D3329] hover:border-[#A7713A] hover:bg-white'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="hv-full-name"
                      className="block text-xs font-semibold text-[#18130E]"
                    >
                      Full Name <span className="text-[#A7713A]">*</span>
                    </label>
                    <input
                      id="hv-full-name"
                      name="fullName"
                      type="text"
                      required
                      value={formValues.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="Dr. Ananya Sharma"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'hv-full-name-error' : undefined}
                      className="mt-1.5 w-full rounded-md border border-[#DCD0C1] bg-white px-3.5 py-2.5 text-sm text-[#18130E] placeholder:text-[#998B7C] focus:border-[#A7713A]"
                    />
                    {errors.fullName && (
                      <p
                        id="hv-full-name-error"
                        role="alert"
                        className="mt-1 text-xs font-medium text-[#B42318]"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="hv-email"
                      className="block text-xs font-semibold text-[#18130E]"
                    >
                      Work Email <span className="text-[#A7713A]">*</span>
                    </label>
                    <input
                      id="hv-email"
                      name="email"
                      type="email"
                      required
                      value={formValues.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="name@institution.org"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'hv-email-error' : undefined}
                      className="mt-1.5 w-full rounded-md border border-[#DCD0C1] bg-white px-3.5 py-2.5 text-sm text-[#18130E] placeholder:text-[#998B7C] focus:border-[#A7713A]"
                    />
                    {errors.email && (
                      <p
                        id="hv-email-error"
                        role="alert"
                        className="mt-1 text-xs font-medium text-[#B42318]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="hv-phone"
                      className="block text-xs font-semibold text-[#18130E]"
                    >
                      Contact Number <span className="text-[#A7713A]">*</span>
                    </label>
                    <input
                      id="hv-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formValues.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="+91 98100 00000"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'hv-phone-error' : undefined}
                      className="mt-1.5 w-full rounded-md border border-[#DCD0C1] bg-white px-3.5 py-2.5 text-sm text-[#18130E] placeholder:text-[#998B7C] focus:border-[#A7713A]"
                    />
                    {errors.phone && (
                      <p
                        id="hv-phone-error"
                        role="alert"
                        className="mt-1 text-xs font-medium text-[#B42318]"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="hv-organisation"
                      className="block text-xs font-semibold text-[#18130E]"
                    >
                      Organisation <span className="text-[#A7713A]">*</span>
                    </label>
                    <input
                      id="hv-organisation"
                      name="organisation"
                      type="text"
                      required
                      value={formValues.organisation}
                      onChange={(e) => updateField('organisation', e.target.value)}
                      placeholder="Hospital, Ministry, Startup, or NGO"
                      aria-invalid={Boolean(errors.organisation)}
                      aria-describedby={errors.organisation ? 'hv-org-error' : undefined}
                      className="mt-1.5 w-full rounded-md border border-[#DCD0C1] bg-white px-3.5 py-2.5 text-sm text-[#18130E] placeholder:text-[#998B7C] focus:border-[#A7713A]"
                    />
                    {errors.organisation && (
                      <p
                        id="hv-org-error"
                        role="alert"
                        className="mt-1 text-xs font-medium text-[#B42318]"
                      >
                        {errors.organisation}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className={formValues.inquiryType === 'Award Nomination' ? '' : 'sm:col-span-2'}>
                    <label
                      htmlFor="hv-designation"
                      className="block text-xs font-semibold text-[#18130E]"
                    >
                      Designation / Role
                    </label>
                    <input
                      id="hv-designation"
                      name="designation"
                      type="text"
                      value={formValues.designation}
                      onChange={(e) => updateField('designation', e.target.value)}
                      placeholder="Medical Director, Founder, Policy Advisor"
                      className="mt-1.5 w-full rounded-md border border-[#DCD0C1] bg-white px-3.5 py-2.5 text-sm text-[#18130E] placeholder:text-[#998B7C] focus:border-[#A7713A]"
                    />
                  </div>

                  {formValues.inquiryType === 'Award Nomination' && (
                    <div>
                      <label
                        htmlFor="hv-award-category"
                        className="block text-xs font-semibold text-[#18130E]"
                      >
                        Award Category <span className="text-[#A7713A]">*</span>
                      </label>
                      <select
                        id="hv-award-category"
                        name="awardCategory"
                        value={formValues.awardCategory}
                        onChange={(e) => {
                          updateField('awardCategory', e.target.value);
                          onAwardCategoryChange(e.target.value);
                        }}
                        aria-invalid={Boolean(errors.awardCategory)}
                        aria-describedby={errors.awardCategory ? 'hv-category-error' : undefined}
                        className="mt-1.5 w-full rounded-md border border-[#DCD0C1] bg-white px-3 py-2.5 text-sm text-[#18130E] focus:border-[#A7713A]"
                      >
                        <option value="">Select a category...</option>
                        {ALL_AWARD_OPTIONS.map((title) => (
                          <option key={title} value={title}>
                            {title}
                          </option>
                        ))}
                      </select>
                      {errors.awardCategory && (
                        <p
                          id="hv-category-error"
                          role="alert"
                          className="mt-1 text-xs font-medium text-[#B42318]"
                        >
                          {errors.awardCategory}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="hv-message"
                    className="block text-xs font-semibold text-[#18130E]"
                  >
                    {formValues.inquiryType === 'Award Nomination'
                      ? 'Impact Summary for EY Review '
                      : 'Notes or Partnership Goals'}
                    {formValues.inquiryType === 'Award Nomination' && (
                      <span className="text-[#A7713A]">*</span>
                    )}
                  </label>
                  <textarea
                    id="hv-message"
                    name="message"
                    rows={3}
                    value={formValues.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder={
                      formValues.inquiryType === 'Award Nomination'
                        ? 'Briefly describe clinical or public-health outcomes and scale...'
                        : 'Share your areas of interest or partnership goals...'
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'hv-message-error' : undefined}
                    className="mt-1.5 w-full rounded-md border border-[#DCD0C1] bg-white px-3.5 py-2.5 text-sm text-[#18130E] placeholder:text-[#998B7C] focus:border-[#A7713A]"
                  />
                  {errors.message && (
                    <p
                      id="hv-message-error"
                      role="alert"
                      className="mt-1 text-xs font-medium text-[#B42318]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[11px] text-[#7A6B5C]">
                    Required fields marked with <span className="text-[#A7713A]">*</span>
                  </p>
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#93602C] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#7A4E22]"
                  >
                    Submit {formValues.inquiryType}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
