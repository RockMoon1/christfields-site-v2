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
  await expect(page.getByRole('link', { name: 'John 1:49' })).toHaveAttribute('href', /JHN01.htm#V49$/);
  await expect(page.locator('h2[id^="doc_"]')).toHaveCount(8);
});

for (const width of [320, 390, 768, 1280]) {
  test('study and beliefs pages fit a ' + width + 'px screen', async ({ page }) => {
    await page.setViewportSize({ width, height: 840 });
    for (const path of ['/scholarflow', '/faithflow/studies', '/beliefs']) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(0);
    }
  });
}
