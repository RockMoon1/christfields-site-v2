import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test.use({ baseURL: 'http://127.0.0.1:3000' });

test.beforeAll(async () => {
  const { assertLocalPreview } = await import('../../scripts/lib/local-preview-health.mjs');
  await assertLocalPreview();
});

test('LearnFlow is free across discovery and billing pages', async ({ page }) => {
  await page.goto('/');
  const tile = page.locator('#projects a[href="/scholarflow"]');
  await expect(tile).toContainText('LearnFlow is free. GraceFlow is free to start.');
  await tile.click();
  await expect(page.getByRole('article', {name: 'LearnFlow'})).toContainText('Free to use');
  await expect(page.getByRole('article', {name: 'GraceFlow'})).toContainText('GraceFlow+ is optional.');
  await expect(page.getByRole('main')).not.toContainText(/free during beta/i);

  for (const path of ['/terms', '/privacy']) {
    await page.goto(path);
    const main = page.getByRole('main');
    await expect(main).toContainText('LearnFlow');
    await expect(main).not.toContainText(/LearnFlow study tier/i);
    const billing = main.locator('li, p').filter({hasText: /GraceFlow\+/});
    await expect(billing).toContainText('Stripe');
    await expect(billing).not.toContainText(/(?:and|or) LearnFlow/i);
  }
});

test('ScholarFlow leads to the two live apps and keeps its worksheet separate', async ({ page }) => {
  await page.goto('/scholarflow');
  const apps = page.getByRole('region', {name: 'ScholarFlow apps and tools'});
  await expect(apps.getByRole('heading')).toHaveText(['LearnFlow', 'GraceFlow', 'Study notes']);
  const desk = 'https://graceflows.netlify.app/learnflow/';
  await expect(page.getByLabel('Bible reference')).toHaveCount(0);
  for (const [name, href] of [['LearnFlow', desk], ['GraceFlow', 'https://graceflows.netlify.app/']]) {
    const launch = apps.getByRole('article', {name}).getByRole('link', {name: new RegExp('Open ' + name)});
    await expect(launch).toHaveAttribute('href', href);
    await expect(launch).toHaveAttribute('rel', /noreferrer/);
  }
  await apps.getByText(/Android home screen/).click();
  await expect(apps.locator('details a').first()).toHaveAttribute('href', desk);
  await expect(apps.getByText('Install and create shortcut', {exact: true})).toBeVisible();
  await apps.getByRole('link', {name: 'Open the worksheet'}).click();
  await expect(page).toHaveURL(/\/scholarflow\/notes$/);
  await expect(page.getByLabel('Bible reference')).toBeVisible();
});

test('a John 3 selection changes the question, destination, screenshot and phone code together', async ({ page }) => {
  await page.setViewportSize({width: 1280, height: 900});
  await page.goto('/scholarflow');
  const app = page.getByRole('article', {name: 'LearnFlow'});
  const launch = app.getByRole('link', {name: /Open LearnFlow/});
  await launch.focus();
  await page.keyboard.press('Tab');
  for (const [index, [word, verse, target, greek, transliteration, prompt]] of [
    ['Loved', '16', '261', 'ἠγάπησεν', 'ēgapēsen', 'Who loves'],
    ['Wind', '8', '135', 'πνεῦμα', 'pneuma', 'compare to the wind'],
    ['Light', '19', '335', 'φῶς', 'phōs', 'comes to the light'],
  ].entries()) {
    if (index) await page.keyboard.press('ArrowRight');
    const choice = app.getByRole('radio', {name: word});
    await expect(choice).toBeFocused();
    await expect(choice).toBeChecked();
    await expect(app.getByText(word, {exact: true})).toHaveCSS('outline-style', 'solid');
    await expect(app.locator('input:checked + span')).toHaveCSS('text-decoration-line', 'underline');
    for (const other of await app.locator('input:not(:checked) + span').all()) {
      await expect(other).toHaveCSS('text-decoration-line', 'none');
    }
    await expect(app.locator('[lang="grc"]')).toHaveText(greek);
    await expect(app.locator('[lang="grc-Latn"]')).toHaveText(transliteration);
    await expect(app.getByText(prompt, {exact: false})).toBeVisible();
    const link = app.getByRole('link', {name: new RegExp('Study John 3:' + verse)});
    await expect(link).toHaveAttribute('href', `https://graceflows.netlify.app/learnflow/#/read/JHN/3/${verse}/w${target}`);
    await expect(link).toHaveAttribute('rel', /noreferrer/);
    await expect(app.getByRole('link', {name: /preview full size/})).toHaveAttribute('href', `/assets/learnflow/${word.toLowerCase()}.png`);
    const preview = app.getByAltText(new RegExp('Greek behind .*' + word + '.*John 3:' + verse, 'i'));
    const imageUrl = await preview.evaluate(async (image: HTMLImageElement) => {
      await image.decode();
      return decodeURIComponent(image.currentSrc);
    });
    expect(imageUrl).toContain('/' + word.toLowerCase() + '.');
    const qr = app.getByRole('img', {name: /QR code/});
    await expect(qr).toBeVisible();
    await expect(qr).toHaveAttribute('src', `/assets/learnflow/${word.toLowerCase()}-qr.png`);
  }
  await page.setViewportSize({width: 360, height: 800});
  await expect(app.getByAltText(/QR code/)).toBeHidden();
  await app.getByText('Wind', {exact: true}).click();
  await expect(app.getByText('Wind', {exact: true})).toHaveCSS('text-decoration-line', 'underline');
  await expect(app.getByText('Light', {exact: true})).toHaveCSS('text-decoration-line', 'none');
  await expect(app.locator('[lang="grc"]')).toHaveText('πνεῦμα');
  await expect(app.getByRole('link', {name: /Study John 3:8/})).toBeVisible();
  await page.emulateMedia({media: 'print'});
  const printedWord = app.getByText('Wind', {exact: true});
  await expect(printedWord).toHaveCSS('text-decoration-line', 'underline');
  await expect(printedWord).toHaveCSS('color', 'rgb(0, 0, 0)');
  await expect(app.locator('[lang="grc"]')).toHaveCSS('color', 'rgb(0, 0, 0)');
  await expect(app.getByRole('button', {name: 'Copy link'})).toBeHidden();
});

test('enlarged John 3 words stay clear of the phone code and preview', async ({ page }) => {
  await page.goto('/scholarflow');
  await page.evaluate(() => document.fonts.ready);
  const app = page.getByRole('article', {name: 'LearnFlow'});
  for (const [width, size] of [[768, 24], [1024, 32], [320, 32]]) {
    await page.setViewportSize({width, height: 820});
    await page.evaluate(px => { document.documentElement.style.fontSize = px + 'px'; }, size);
    await app.getByText('Wind', {exact: true}).click();
    await expect(app.getByAltText(/QR code/)).toBeHidden();
    await expect(app.locator('[lang="grc"]')).toHaveText('πνεῦμα');
    await expect(app.getByRole('link', {name: /Study John 3:8/})).toBeVisible();
    for (const part of await app.locator('fieldset, [aria-live="polite"], figure:visible').all()) {
      expect(await part.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  }
});

test('sharing copies only the selected public study and offers a manual fallback', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async (url: string) => {
        if (document.body.dataset.copied) throw new Error('Clipboard unavailable');
        document.body.dataset.copied = url;
      } },
    });
  });
  await page.goto('/scholarflow?note=do-not-share#learnflow');
  const app = page.getByRole('article', {name: 'LearnFlow'});
  await app.getByText('Wind', {exact: true}).click();
  const copy = app.getByRole('button', {name: 'Copy link'});
  await copy.click();
  await expect(page.locator('body')).toHaveAttribute('data-copied', 'https://graceflows.netlify.app/learnflow/#/read/JHN/3/8/w135');
  await expect(app.getByRole('status')).toContainText('John 3:8 study link copied.');
  await app.getByText('Light', {exact: true}).click();
  await copy.click();
  const manual = app.getByLabel('Copy this study link manually');
  await expect(manual).toHaveValue('https://graceflows.netlify.app/learnflow/#/read/JHN/3/19/w335');
  await app.getByText('Loved', {exact: true}).click();
  await expect(manual).toHaveCount(0);
});

test('study sections retain independent notes and export a local file', async ({ page }) => {
  const writes: string[] = [];
  await page.route('**/*', (route) => {
    if (['GET', 'HEAD', 'OPTIONS'].includes(route.request().method())) return route.continue();
    writes.push(route.request().url());
    return route.abort();
  });
  await page.goto('/scholarflow/notes');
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

test('an earlier study is read locally without replacing or exporting it', async ({ page }) => {
  await page.goto('/scholarflow/notes');
  const requests: string[] = [];
  page.on('request', req => requests.push(req.url() + (req.postData() ?? '')));
  await page.locator('#study-notes').fill('Current observation');
  await page.getByText('Compare with an earlier study').click();
  const input = page.getByLabel('Earlier notes');
  await input.setInputFiles({name:'wrong.html', mimeType:'text/html', buffer:Buffer.from('no')});
  await expect(page.getByRole('status').filter({hasText: 'Choose a plain text'})).toBeVisible();
  await input.setInputFiles({name:'study.txt', mimeType:'text/plain', buffer:Buffer.from('Earlier content <b>literal</b>')});
  const earlier = page.getByRole('region', {name: 'Earlier study text'});
  await expect(earlier).toHaveText('Earlier content <b>literal</b>');
  await expect(earlier.locator('b')).toHaveCount(0);
  await page.getByLabel('What holds up on a second reading?').fill('Revisited context');
  const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Download notes' }).click()]);
  const result = await readFile(await file.path(), 'utf8');
  expect(result).toContain('Current observation');
  expect(result).toContain('Second reading\nRevisited context');
  expect(result).not.toContain('Earlier content');
  await page.getByRole('button', {name: 'Close file'}).click();
  await expect(input).toBeFocused();
  await expect(earlier).toHaveCount(0);
  expect(requests.join(' ')).not.toMatch(/Earlier|Revisited|observation/);
});

test('ScholarFlow opens the chosen reference and keeps passage text and notes local', async ({ page }) => {
  const requests: string[] = [];
  await page.route('https://www.biblegateway.com/**', route => {
    requests.push(route.request().url());
    return route.abort();
  });
  await page.goto('/scholarflow/notes');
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
  await page.getByRole('link', { name: 'study worksheet' }).click();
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
    for (const path of ['/scholarflow', '/scholarflow/notes', '/scholarflow-resources', '/faithflow/studies', '/beliefs']) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(0);
    }
  });
}
