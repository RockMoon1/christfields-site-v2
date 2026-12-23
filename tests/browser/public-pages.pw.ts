import { expect, test } from '@playwright/test';

test.use({ baseURL: 'http://127.0.0.1:3000' });

test.beforeAll(async () => {
  const { assertLocalPreview } = await import('../../scripts/lib/local-preview-health.mjs');
  await assertLocalPreview();
});

test('every public sitemap destination is reachable from home and identifies itself', async ({ page, request }) => {
  const origin = 'https://christfields2717.com';
  const xml = await (await request.get('/sitemap.xml')).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url));
  const paths = urls.map(({ pathname }) => pathname);
  expect(paths).toEqual(expect.arrayContaining([
    '/', '/about', '/beliefs', '/small-groups', '/finding-community', '/faithflow',
    '/faithflow/studies', '/faithflow/coffee-with-a-friend', '/faithflow-resources',
    '/scholarflow', '/scholarflow/notes', '/scholarflow-resources', '/journal', '/privacy', '/terms',
  ]));
  expect(new Set(paths).size).toBe(paths.length);
  const destinations = new Map<string, string[]>();
  const titles = new Set<string>();
  for (const url of urls) {
    expect(url.origin).toBe(origin);
    const path = url.pathname;
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(200);
    const data = await page.evaluate(({ html, href }) => {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      return {
        title: doc.title,
        mainHeadings: doc.querySelectorAll('main h1').length,
        robots: doc.querySelector<HTMLMetaElement>('meta[name=robots]')?.content ?? '',
        canonical: doc.querySelector('link[rel=canonical]')?.getAttribute('href'),
        description: doc.querySelector<HTMLMetaElement>('meta[name=description]')?.content,
        cover: doc.querySelector<HTMLMetaElement>('meta[property="og:image"]')?.content,
        links: Array.from(doc.querySelectorAll('a[href]'), a => new URL(a.getAttribute('href')!, href))
          .filter(u => u.origin === new URL(href).origin).map(u => u.pathname),
      };
    }, { html: await response.text(), href: url.href });
    expect(data.title, path).toBeTruthy();
    expect(data.description, path).toBeTruthy();
    expect(data.mainHeadings, path).toBe(1);
    expect(data.robots, path).not.toMatch(/noindex/);
    expect(data.canonical && new URL(data.canonical).href, path).toBe(url.href);
    expect(data.cover, path).toBeTruthy();
    expect(data.links, path).toContain('/faithflow-resources');
    titles.add(data.title);
    destinations.set(path, data.links);
  }
  expect(titles.size).toBe(paths.length);
  const reachable = new Set(['/']);
  for (const path of reachable) {
    for (const target of destinations.get(path) ?? []) reachable.add(target);
  }
  expect(paths.filter(path => !reachable.has(path))).toEqual([]);
  for (const path of ['/leaders/readiness', '/forms', '/osint-feedback']) {
    expect(paths).not.toContain(path);
    const res = await request.get(path);
    expect(res.status()).toBe(200);
    expect(await res.text()).toMatch(/name="robots" content="noindex/);
  }
});

test('help is reachable by keyboard with recovery and focus links outside the sign-up flow', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Help and resources', exact: true }).press('Enter');
  await expect(page).toHaveURL(/\/faithflow-resources$/);
  await expect(page.locator('a[href="tel:988"]')).toBeVisible();
  const topics = page.getByRole('navigation', { name: 'Resource topics' });
  await topics.getByRole('link', { name: 'Recovery and accountability' }).press('Enter');
  await expect(page.locator('#support')).toBeFocused();
  await expect.poll(() => page.locator('#support-title').evaluate(el => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(88);
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: /Celebrate Recovery/ })).toBeFocused();
  const resources = await page.locator('main section[id] li a').evaluateAll(links => links.map(a => new URL((a as HTMLAnchorElement).href).hostname));
  expect(resources).toEqual(expect.arrayContaining([
    'www.celebraterecovery.com', 'www.covenanteyes.com', 'everaccountable.com',
    'freedom.to', 'www.opal.so', 'reclaim.ai',
  ]));
});

test('existing bookmarks still land on useful content below the navigation', async ({ page }) => {
  await page.clock.install();
  for (const url of ['/small-groups#begin', '/small-groups#next-step', '/scholarflow#study', '/scholarflow#preview']) {
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    // Change the first fragment while the initial scroll adjustments are still
    // scheduled, then advance through them before checking the second target.
    if (url.endsWith('#begin')) await page.clock.runFor(175);
    if (url.endsWith('#next-step')) await page.clock.runFor(1000);
    const target = page.locator(url.slice(url.indexOf('#')));
    await expect(target).toBeInViewport({ ratio: 1 });
    await expect.poll(() => target.evaluate(el => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(88);
  }
});
