import test from 'node:test';
import assert from 'node:assert/strict';
import { TENTATIVE_AGENDA } from '../data/summitData';
import {
  filterAgendaSessions,
  validateInquiryForm,
  generateSubmissionReference,
  getChapterProgress,
  type InquiryFormValues,
} from './summitLogic';

test('filterAgendaSessions returns all 11 PDF sessions for All filter', () => {
  const result = filterAgendaSessions(TENTATIVE_AGENDA, 'All', '');
  assert.equal(result.length, 11);
});

test('filterAgendaSessions filters correctly by session format', () => {
  const panels = filterAgendaSessions(TENTATIVE_AGENDA, 'Panel Discussion', '');
  assert.equal(panels.length, 5);
  assert.ok(panels.every((s) => s.format === 'Panel Discussion'));

  const keynotes = filterAgendaSessions(TENTATIVE_AGENDA, 'Keynote & Special', '');
  assert.equal(keynotes.length, 2);

  const firesides = filterAgendaSessions(TENTATIVE_AGENDA, 'Fireside Chat', '');
  assert.equal(firesides.length, 4);
});

test('filterAgendaSessions filters by speaker name, organisation, and chapter topic', () => {
  const aiSessions = filterAgendaSessions(TENTATIVE_AGENDA, 'All', 'Google Health-AI');
  assert.equal(aiSessions.length, 1);
  assert.equal(aiSessions[0].theme, 'Building a Responsible AI Ecosystem in Indian Healthcare');

  const ayushSessions = filterAgendaSessions(TENTATIVE_AGENDA, 'Fireside Chat', 'AYUSH');
  assert.equal(ayushSessions.length, 1);

  const none = filterAgendaSessions(TENTATIVE_AGENDA, 'All', 'nonexistent-topic-xyz');
  assert.equal(none.length, 0);
});

test('validateInquiryForm rejects empty required fields and invalid email/phone', () => {
  const invalid: InquiryFormValues = {
    inquiryType: 'Delegate Pass',
    fullName: 'A',
    email: 'not-an-email',
    phone: '12345',
    organisation: '',
    designation: '',
    awardCategory: '',
    message: '',
  };

  const result = validateInquiryForm(invalid);
  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.organisation);
});

test('validateInquiryForm enforces category and impact summary for Award Nomination', () => {
  const missingCategory: InquiryFormValues = {
    inquiryType: 'Award Nomination',
    fullName: 'Dr. Meera Iyer',
    email: 'meera.iyer@aiims.edu',
    phone: '+91 98100 12345',
    organisation: 'AIIMS New Delhi',
    designation: 'Senior Consultant',
    awardCategory: '',
    message: 'Too short',
  };

  const result = validateInquiryForm(missingCategory);
  assert.equal(result.isValid, false);
  assert.ok(result.errors.awardCategory);
  assert.ok(result.errors.message);

  const validNomination: InquiryFormValues = {
    ...missingCategory,
    awardCategory: 'AI & Robotics in Healthcare Innovation',
    message:
      'Deployed early retinal diabetic screening AI across 45 primary care centres in Uttar Pradesh.',
  };
  const okResult = validateInquiryForm(validNomination);
  assert.equal(okResult.isValid, true);
  assert.deepEqual(okResult.errors, {});
});

test('generateSubmissionReference produces deterministic formatted receipt codes', () => {
  assert.equal(generateSubmissionReference('Award Nomination', 1), 'HV26-AWD-0001');
  assert.equal(generateSubmissionReference('Delegate Pass', 42), 'HV26-DEL-0042');
  assert.equal(generateSubmissionReference('Partner With Us', 7), 'HV26-PRT-0007');
});

test('getChapterProgress calculates bounded completion percentages', () => {
  assert.equal(getChapterProgress(0, 6), 17);
  assert.equal(getChapterProgress(2, 6), 50);
  assert.equal(getChapterProgress(5, 6), 100);
  assert.equal(getChapterProgress(0, 0), 0);
});
