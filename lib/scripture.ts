import { bibleUrl, cleanReference } from '@/lib/dashboard/bible';

export const studyExample = 'Matthew 26:14–25';

// https://www.lockman.org/permission-to-quote-copyright-trademark-information/
export const nasb1995Credit = {
  notice: 'Scripture quotations taken from the (NASB®) New American Standard Bible®, Copyright © 1960, 1971, 1977, 1995 by The Lockman Foundation. Used by permission. All rights reserved.',
  url: 'https://www.lockman.org/',
} as const;

export const studyEditions = [
  { version: 'NASB1995', label: 'NASB 1995', purpose: 'Close study' },
  { version: 'ESV', label: 'ESV', purpose: 'Easier reading' },
] as const;

type Edition = (typeof studyEditions)[number]['version'];

/** Outbound links only. Leave the punctuation in the displayed reference intact. */
export function readingUrl(reference: string, version: Edition = 'ESV') {
  return bibleUrl(reference.replace(/[–—]/g, '-'), version);
}

/** Accept a single reference or a split reading such as John 4:4–30, 39–42. */
export function studyReference(input: string): string {
  const value = input.trim().replace(/\s+/g, ' ').replace(/\s*[-–—]\s*/g, '–');
  if (!value) return studyExample;
  if (value.length > 60) return '';
  const [first, ...more] = value.split(/\s*,\s*/);
  if (!cleanReference(first)) return '';
  if (more.length && (!first.includes(':') || more.some(part => !/^\d{1,3}(?:–\d{1,3})?$/.test(part)))) return '';
  return [first, ...more].join(', ');
}
