import { expect, test } from '@playwright/test';

const route = '/faithflow/coffee-with-a-friend';

test.use({ baseURL: 'http://127.0.0.1:3000' });

test.beforeAll(async () => {
  const { assertLocalPreview } = await import('../../scripts/lib/local-preview-health.mjs');
  await assertLocalPreview();
});

test.beforeEach(async ({ page }) => {
  await page.route('**/*', (r) =>
    ['GET', 'HEAD', 'OPTIONS'].includes(r.request().method()) ? r.continue() : r.abort());
});

test('coffee topics work by keyboard, preserve drafts, and print only the selected guide', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (text: string) => {
      if (text !== 'Would you like to catch up?') throw new Error('Copy blocked');
    } } });
  });
  await page.goto(route);
  const topic = page.getByRole('radio', { name: 'Getting acquainted' });
  await topic.focus();
  await page.keyboard.press('ArrowRight');
  const selected = page.getByRole('radio', { name: 'Catching up' });
  await expect(selected).toBeChecked();
  await expect(selected).toBeFocused();
  await expect(selected.locator('..')).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Tab');
  const edit = page.getByRole('textbox', { name: 'Your invitation' });
  await expect(edit).toBeFocused();
  await edit.fill('Would you like to catch up?');
  const copy = page.getByRole('button', { name: 'Copy invitation' });
  await copy.click();
  await expect(page.getByRole('status')).toContainText('Copied.');
  await page.getByRole('radio', { name: 'A hard week' }).check();
  await expect(page.getByRole('link', { name: /Romans 12/ })).toBeVisible();
  await copy.click();
  await expect(page.getByRole('status')).toContainText('Automatic copying is unavailable');
  await expect(edit).toBeFocused();
  await edit.fill('');
  await expect(copy).toBeDisabled();
  await selected.check();
  await expect(edit).toHaveValue('Would you like to catch up?');
  await page.emulateMedia({ media: 'print' });
  await expect(page.getByRole('article')).toHaveCount(1);
  await expect(page.getByText('Luke 24:13–35', { exact: false })).toBeVisible();
  await expect(page.locator('textarea:visible')).toHaveCount(0);
  await expect(page.locator('nav:visible, footer:visible')).toHaveCount(0);
});

test('group inquiry needs only a name and email, with no real delivery', async ({ page }) => {
  const payloads: unknown[] = [];
  await page.route('**/api/submit', async (r) => {
    payloads.push(r.request().postDataJSON());
    await r.fulfill({ json: { ok: true } });
  });
  await page.goto('/');
  await page.getByRole('link', { name: 'Explore small groups', exact: true }).click();
  await expect(page).toHaveURL(/\/small-groups$/);
  await page.getByLabel('First name').fill('Test');
  await page.getByLabel('Your email address').fill('test@example.invalid');
  await page.getByRole('button', { name: 'Get in touch' }).click();
  await expect(page.getByRole('heading', { name: 'Thank you for reaching out.' })).toBeFocused();
  await expect(page.getByText(/Lisandro will review it/)).toContainText('Membership requires a separate invitation.');
  expect(payloads).toEqual([{
    formName: 'faithflow', interest: 'community', name: 'Test', email: 'test@example.invalid', message: '', botField: '',
  }]);
});

test('a failed inquiry preserves the draft and a retry can succeed', async ({ page }) => {
  let attempts = 0;
  await page.route('**/api/submit', async (r) => {
    if (++attempts === 1) return r.fulfill({ status: 503, json: { error: 'Try later.' } });
    await r.fulfill({ json: { ok: true } });
  });
  await page.clock.install();
  await page.goto('/small-groups#get-involved');
  await page.getByLabel('First name').fill('Test');
  await page.getByLabel('Your email address').fill('test@example.invalid');
  const message = page.getByLabel('Your question (optional)');
  await message.fill('Are any groups meeting on Tuesdays?');
  const send = page.getByRole('button', { name: 'Get in touch' });
  await send.click();
  await expect(page.getByRole('alert').filter({ hasText: 'Try later.' })).toBeVisible();
  await expect(message).toHaveValue('Are any groups meeting on Tuesdays?');
  await send.click();
  await expect(page.getByText('Please wait a moment before trying again.')).toBeVisible();
  expect(attempts).toBe(1);
  await page.clock.fastForward(11_000);
  await send.click();
  await expect(page.getByRole('heading', { name: 'Thank you for reaching out.' })).toBeVisible();
  expect(attempts).toBe(2);
});
