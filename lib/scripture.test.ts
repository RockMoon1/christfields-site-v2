import { describe, expect, it } from 'vitest';
import { nasb1995Credit, readingUrl, studyEditions, studyExample, studyReference } from './scripture';

describe('study links', () => {
  it('uses the console example only for an empty field', () => {
    expect(studyReference('  ')).toBe(studyExample);
    expect(studyReference('   1  Peter  5:2 - 3 ')).toBe('1 Peter 5:2–3');
    expect(studyReference('John 4:4–30,39–42')).toBe('John 4:4–30, 39–42');
  });

  it('does not turn invalid input into an unrelated search', () => {
    for (const ref of ['my personal observations', 'John 1:5&version=KJV', 'John 1:5, text', 'John 1:2,', 'Romans 1:3' + 'a'.repeat(64)]) {
      expect(studyReference(ref)).toBe('');
    }
  });

  it('keeps NASB 1995 first and links whole readings to the ESV by default', () => {
    expect(studyEditions.map(e => e.version)).toEqual(['NASB1995', 'ESV']);
    const url = new URL(readingUrl('John 4:4–30, 39–42'));
    expect(url.origin).toBe('https://www.biblegateway.com');
    expect(url.searchParams.get('search')).toBe('John 4:4-30, 39-42');
    expect(url.searchParams.get('version')).toBe('ESV');
  });

  it('provides the linked publisher credit for the 1995 edition', () => {
    expect(nasb1995Credit.notice).toContain('1960, 1971, 1977, 1995 by The Lockman Foundation');
    expect(nasb1995Credit.notice).not.toContain('2020');
    expect(nasb1995Credit.url).toBe('https://www.lockman.org/');
  });
});
