import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test.use({ baseURL: 'http://127.0.0.1:3000' });

test.beforeAll(async () => {
  const { assertLocalPreview } = await import('../../scripts/lib/local-preview-health.mjs');
  await assertLocalPreview();
});

test('study sections retain independent notes and export a local file', async ({ page }) => {
  const writes: string[] = [];
  await page.route('**/*', (route) => {
    if (['GET', 'HEAD', 'OPTIONS'].includes(route.request().method())) return route.continue();
    writes.push(route.request().url());
    return route.abort();
  });
  await page.goto('/scholarflow');
  const download = page.getByRole('button', { name: 'Download notes' });
  await expect(download).toBeDisabled();
  await page.getByLabel('Bible reference').fill('Matthew 26:14–25');
  await page.getByLabel(/Passage text/).fill('Sample passage');
  const sections = ['Observation', 'Context', 'Words', 'Interpretation', 'Application'];
  const input = page.locator('#study-notes');
  for (const section of sections) {
    await page.getByText(section, { exact: true }).click();
    await expect(input).toHaveValue('');
    await input.fill('Private thought for ' + section);
  }
  await page.getByText('Observation', { exact: true }).click();
  await expect(input).toHaveValue('Private thought for Observation');
  const [file] = await Promise.all([page.waitForEvent('download'), download.click()]);
  const text = await readFile(await file.path(), 'utf8');
  expect(text).toContain('Matthew 26:14–25\n\nSample passage');
  for (const label of sections) expect(text).toContain(label + '\nPrivate thought for ' + label);
  await page.getByRole('link', { name: 'How to use biblical hermeneutics' }).click();
  await page.getByText('Compare the words in Greek').click();
  await expect(page.locator('[lang="grc"]')).toHaveText(['κύριε', 'ῥαββί']);
  await page.getByRole('link', { name: /Back to my notes/ }).click();
  await expect(input).toHaveValue('Private thought for Observation');
  expect(writes.filter((url) => url.includes('/api/'))).toEqual([]);
  await page.reload();
  await expect(input).toHaveValue('');
  await expect(download).toBeDisabled();
});

test('ScholarFlow opens the chosen reference and keeps passage text and notes local', async ({ page }) => {
  const requests: string[] = [];
  await page.route('https://www.biblegateway.com/**', route => {
    requests.push(route.request().url());
    return route.abort();
  });
  await page.goto('/scholarflow');
  const desk = page.getByRole('region', { name: 'Study console' });
  const reference = desk.getByLabel('Bible reference');
  const nasb = desk.getByRole('link', { name: /NASB 1995/ });
  const esv = desk.getByRole('link', { name: /ESV/ });
  await expect(nasb).toHaveAttribute('href', /search=Matthew%2026%3A14-25&version=NASB1995$/);
  await reference.fill('John 4:4–30, 39–42');
  await page.keyboard.press('Tab');
  await expect(nasb).toBeFocused();
  await expect(nasb).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Tab');
  await expect(esv).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(desk.getByLabel(/Passage text/)).toBeFocused();
  await desk.getByLabel(/Passage text/).fill('Private passage sample');
  await desk.locator('#study-notes').fill('Private notes sample');
  for (const [link, version] of [[nasb, 'NASB1995'], [esv, 'ESV']] as const) {
    const url = new URL((await link.getAttribute('href'))!);
    expect(url.origin + url.pathname).toBe('https://www.biblegateway.com/passage/');
    expect([...url.searchParams.entries()]).toEqual([['search', 'John 4:4-30, 39-42'], ['version', version]]);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noreferrer/);
  }
  await reference.fill('John 1:1&version=bad');
  await expect(desk.getByText(/Use a reference like/)).toBeVisible();
  await expect(desk.locator('a[href*="biblegateway"]')).toHaveCount(0);
  await reference.clear();
  await expect(esv).toHaveAttribute('href', /search=Matthew%2026%3A14-25&version=ESV$/);
  await expect(desk.locator('#study-notes')).toHaveValue('Private notes sample');
  await page.goto('/scholarflow-resources');
  for (const version of ['NASB1995', 'ESV']) {
    await expect(page.locator(`main a[href$="version=${version}"]`)).toHaveAttribute('href', /search=Matthew%2026%3A14-25&/);
  }
  expect(requests).toEqual([]);
});

test('reading links cover the complete cited passages without replacing printed quotes', async ({ page }) => {
  const references: Record<string, string[]> = {
    '/faithflow/studies': ['John 1:35-51', 'John 4:4-30, 39-42', 'John 15:1-17', 'John 20:19-31'],
    '/faithflow/coffee-with-a-friend': ['John 1:35-51', 'Luke 24:13-35', 'Romans 12:9-18'],
    '/faithflow-resources': ['1 Thessalonians 5:19-22', 'Acts 17:10-12'],
    '/journal/how-to-read-the-bible-with-a-friend': ['John 1:35-51'],
    '/journal/how-to-make-friends-after-church': ['Romans 12:9-18'],
    '/beliefs': ['John 17:3', 'John 3:16', 'Ephesians 2:8-10', 'John 15:1-17', 'Matthew 26:14-25', 'John 1:49', 'Matthew 7:21-23', 'John 20:24-31'],
  };
  for (const [path, expected] of Object.entries(references)) {
    await page.goto(path);
    const links = page.locator('main a[href*="biblegateway.com/passage/"]');
    const actual = await links.evaluateAll(all => all.map(a => {
      const url = new URL((a as HTMLAnchorElement).href);
      return [url.searchParams.get('search'), url.searchParams.get('version')];
    }));
    expect(actual, path).toEqual(expected.map(ref => [ref, 'ESV']));
    await expect(page.locator('main a[href*="ebible.org"]')).toHaveCount(0);
  }
});

test('John is a group study preview with no published daily plan', async ({ page, request }) => {
  const map = await (await request.get('/sitemap.xml')).text();
  expect(map).toContain('/faithflow/studies</loc>');
  expect(map).not.toContain('/walk/john');
  for (const path of ['/walk/john', '/walk/john/1', '/walk/john/calendar']) {
    expect((await request.get(path)).status()).toBe(404);
  }
  await page.goto('/faithflow/studies');
  await expect(page.getByText('Season one · Preview')).toBeVisible();
  await expect(page.getByText(/No dates have been announced/)).toBeVisible();
  await expect(page.getByRole('link', { name: /Read John / })).toHaveCount(4);
  await page.getByRole('link', { name: 'ScholarFlow study console' }).click();
  await expect(page.getByLabel('Bible reference')).toBeVisible();
});

test('the beliefs page shows both titles in context alongside the existing affirmations', async ({ page }) => {
  await page.goto('/beliefs');
  await expect(page.getByRole('main')).toContainText('It isn’t me, is it, Lord?');
  await expect(page.getByRole('main')).toContainText('It isn’t me, is it, Rabbi?');
  await expect(page.getByRole('link', { name: /John 1:49/ })).toHaveAttribute('href', /search=John%201%3A49&version=ESV$/);
  await expect(page.getByText(/Quotations from Matthew 26:22, 25 \(World English Bible Classic\)/)).toBeVisible();
  await expect(page.locator('h2[id^="doc_"]')).toHaveCount(8);
});

for (const width of [320, 390, 768, 1280]) {
  test('study and beliefs pages fit a ' + width + 'px screen', async ({ page }) => {
    await page.setViewportSize({ width, height: 840 });
    for (const path of ['/scholarflow', '/scholarflow-resources', '/faithflow/studies', '/beliefs']) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(0);
    }
  });
}
