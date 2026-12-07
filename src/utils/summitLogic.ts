import type { AgendaSession, SessionFormat } from '../data/summitData';

export type AgendaFormatFilter =
  | 'All'
  | 'Keynote & Special'
  | 'Fireside Chat'
  | 'Panel Discussion';

export type InquiryType =
  | 'Delegate Pass'
  | 'Award Nomination'
  | 'Partner With Us'
  | 'Media / Speaker';

export interface InquiryFormValues {
  inquiryType: InquiryType;
  fullName: string;
  email: string;
  phone: string;
  organisation: string;
  designation: string;
  awardCategory: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof InquiryFormValues, string>>;
}

/**
 * Filter summit agenda sessions by format group and free-text query across
 * session themes, speaker names, speaker roles, and Health First chapter refs.
 */
export function filterAgendaSessions(
  sessions: AgendaSession[],
  formatFilter: AgendaFormatFilter,
  searchQuery: string
): AgendaSession[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return sessions.filter((session) => {
    const matchesFormat =
      formatFilter === 'All'
        ? true
        : formatFilter === 'Keynote & Special'
          ? session.format === 'Special Address' || session.format === 'Keynote Address'
          : session.format === (formatFilter as SessionFormat);

    if (!matchesFormat) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      session.theme,
      session.format,
      session.chapterRef,
      ...session.speakers.map((s) => `${s.name} ${s.role}`),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

/**
 * Validate summit registration, award nomination, or partnership inquiry inputs.
 */
export function validateInquiryForm(values: InquiryFormValues): ValidationResult {
  const errors: Partial<Record<keyof InquiryFormValues, string>> = {};

  const trimmedName = values.fullName.trim();
  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const trimmedEmail = values.email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!trimmedEmail || !emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid work or institutional email address.';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid contact number (10 to 15 digits).';
  }

  if (values.organisation.trim().length < 2) {
    errors.organisation = 'Please enter your organisation or institution name.';
  }

  if (values.inquiryType === 'Award Nomination' && !values.awardCategory.trim()) {
    errors.awardCategory = 'Please select an award category for your nomination.';
  }

  if (values.inquiryType === 'Award Nomination' && values.message.trim().length < 20) {
    errors.message =
      'Please provide a brief impact summary (at least 20 characters) for EY review.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Deterministic confirmation reference code for summit desk receipts.
 */
export function generateSubmissionReference(
  inquiryType: InquiryType,
  sequenceNumber: number
): string {
  const prefixMap: Record<InquiryType, string> = {
    'Delegate Pass': 'DEL',
    'Award Nomination': 'AWD',
    'Partner With Us': 'PRT',
    'Media / Speaker': 'SPK',
  };
  const safeSeq = Math.max(1, Math.floor(sequenceNumber));
  return `HV26-${prefixMap[inquiryType]}-${String(safeSeq).padStart(4, '0')}`;
}

/**
 * Compute chapter progression percentage (0-100) for the Health First Code explorer.
 */
export function getChapterProgress(activeIndex: number, totalCount: number): number {
  if (totalCount <= 0) return 0;
  const clamped = Math.min(Math.max(activeIndex, 0), totalCount - 1);
  return Math.round(((clamped + 1) / totalCount) * 100);
}
