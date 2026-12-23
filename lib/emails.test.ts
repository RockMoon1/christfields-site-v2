import { describe, expect, it } from 'vitest';
import {
  autoReplyText,
  normalizePublicSubmissionFormName,
  notificationHtml,
  publicSubmissionLabel,
} from './emails';

describe('public submission email helpers', () => {
  it('separates founder review from updates without using free text in the label', () => {
    expect(publicSubmissionLabel('faithflow', 'future-group')).toBe('FaithFlow membership request for founder review');
    expect(publicSubmissionLabel('faithflow', 'community')).toBe('FaithFlow group inquiry for founder review');
    expect(publicSubmissionLabel('waitlist', 'faithflow')).toBe('Christ Fields updates request');
    expect(publicSubmissionLabel('faithflow', 'custom')).toBe('FaithFlow inquiry');
    const html = notificationHtml({
      formName: 'faithflow', name: 'Example', email: 'a@example.invalid', interest: 'future-group', message: '',
    });
    expect(html).toContain('New FaithFlow membership request for founder review');
  });

  it('normalizes the OSINT feedback form name', () => {
    expect(normalizePublicSubmissionFormName('osint-feedback')).toBe('osint-feedback');
    expect(normalizePublicSubmissionFormName('unexpected')).toBe('waitlist');
  });

  it('labels OSINT feedback distinctly for inbox notifications', () => {
    expect(publicSubmissionLabel('osint-feedback')).toBe('OSINT dashboard feedback');

    const html = notificationHtml({
      formName: 'osint-feedback',
      name: 'River Reviewer',
      email: 'river@example.invalid',
      interest: 'Source review',
      message: 'Discord: river#0000\nSynthetic-only confirmation: yes\n\nThe mirrored source needs a clearer warning.',
    });

    expect(html).toContain('New OSINT dashboard feedback submission');
    expect(html).toContain('The mirrored source needs a clearer warning.');
  });

  it('keeps the OSINT auto reply scoped to synthetic material', () => {
    const text = autoReplyText({ firstName: 'River', formName: 'osint-feedback' });

    expect(text).toContain('synthetic or demo material only');
    expect(text).toContain('proverbs@christfields2717.com');
  });
});
