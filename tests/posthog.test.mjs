// PostHog regression tests. Offline: the local build is served under the production
// hostname (PostHog only starts there), every /chp upload is captured and answered locally,
// and remote config, Google and the enquiry API are never contacted.
// PostHog drops events from browsers it thinks are automated (user agent, userAgentData
// brands, navigator.webdriver), so the test browser presents itself as ordinary Chrome.
// Replay and unload beacons need a real browser: see scripts/posthog-probe.mjs.
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import zlib from 'node:zlib';
import { chromium } from 'playwright';

const local = 'http://127.0.0.1:4181';
const site = 'https://www.crawfordhouseclearance.co.uk';
let server;
let browser;

before(async () => {
  server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', '4181', '--strictPort'], { stdio: ['ignore', 'pipe', 'pipe'] });
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Preview did not start within 15 seconds')), 15000);
    server.stdout.on('data', chunk => {
      if (chunk.toString().replace(/\u001b\[[0-9;]*m/g, '').includes(local)) { clearTimeout(timeout); resolve(); }
    });
    server.once('exit', () => { clearTimeout(timeout); reject(new Error('Preview exited before startup')); });
  });
  browser = await chromium.launch({ headless: true, args: ['--disable-blink-features=AutomationControlled'] });
});

after(async () => {
  await browser?.close();
  if (server && server.exitCode === null) {
    const exited = once(server, 'exit');
    if (process.platform === 'win32') spawnSync('taskkill', ['/PID', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
    else server.kill('SIGTERM');
    await exited;
  }
});

function decode(buffer) {
  let text;
  try { text = zlib.gunzipSync(buffer).toString(); } catch { text = buffer.toString(); }
  const body = JSON.parse(text);
  return Array.isArray(body) ? body : body.batch ?? [body];
}

async function session({ consent = 'accepted', apiStatus = 200 } = {}) {
  const major = browser.version().split('.')[0];
  const context = await browser.newContext({
    userAgent: `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${major}.0.0.0 Safari/537.36`,
    serviceWorkers: 'block',
  });
  await context.addInitScript(() => {
    Object.defineProperty(Navigator.prototype, 'userAgentData', { get: () => undefined });
    Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false });
  });
  if (consent) await context.addCookies([{ name: 'chc_ads_consent', value: 'v1:' + consent, domain: 'www.crawfordhouseclearance.co.uk', path: '/', secure: true, sameSite: 'Lax' }]);
  const events = [];
  const google = [];
  const uploads = [];
  await context.route('**/*', async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (/googletagmanager|google-analytics|doubleclick|googleadservices/.test(url.hostname)) {
      google.push(url.hostname);
      return route.fulfill({ status: 200, contentType: 'text/javascript', body: '' });
    }
    if (url.origin !== site) return route.abort();
    if (url.pathname.startsWith('/chp/')) {
      uploads.push(request.method() + ' ' + url.pathname);
      if (request.method() === 'POST' && !url.pathname.startsWith('/chp/flags')) {
        events.push(...decode(request.postDataBuffer()));
        return route.fulfill({ status: 200, contentType: 'application/json', body: '{"status":1}' });
      }
      return route.abort();
    }
    if (url.pathname === '/api/contact') {
      return route.fulfill({ status: apiStatus, contentType: 'application/json', body: apiStatus === 200 ? '{"ok":true}' : '{"error":"Mock failure"}' });
    }
    const response = await route.fetch({ url: local + url.pathname + url.search });
    return route.fulfill({ response });
  });
  const page = await context.newPage();
  // Stop tel:, mailto: and WhatsApp links leaving the page; the click still reaches the site's listener.
  await page.addInitScript(() => document.addEventListener('click', e => {
    if (e.target instanceof Element && e.target.closest('a[href^="tel:"], a[href^="mailto:"], a[href*="wa.me"]')) e.preventDefault();
  }));
  const named = (name) => events.filter(e => e.event === name);
  const waitFor = async (name, count = 1) => {
    for (let i = 0; i < 100 && named(name).length < count; i++) await page.waitForTimeout(100);
    return named(name);
  };
  return { context, page, events, google, uploads, named, waitFor };
}

async function fill(page) {
  await page.locator('#contact-name').fill('Synthetic test');
  await page.locator('#contact-phone').fill('07000 000000');
  await page.locator('#contact-email').fill('synthetic@example.invalid');
  await page.locator('#contact-location').fill('Test location');
  await page.locator('#contact-details').fill('Local mock only. No enquiry or email.');
}

test('no PostHog request without accepted consent', async () => {
  for (const consent of [null, 'rejected']) {
    const s = await session({ consent });
    try {
      await s.page.goto(site + '/house-clearance-prices');
      await s.page.locator('main a[href="#quote"]').first().click();
      await s.page.locator('#contact-name').click();
      await s.page.waitForTimeout(1500);
      assert.deepEqual(s.uploads, [], `consent ${consent ?? 'undecided'}`);
    } finally { await s.context.close(); }
  }
});

test('contact intent events reach PostHog once each, with placement and no destination', async () => {
  const s = await session();
  try {
    await s.page.goto(site + '/house-clearance-falkirk');
    await s.waitFor('$pageview');
    await s.page.locator('main a[href="#quote"]').first().click();
    await s.page.locator('header a[href^="tel:"]').first().click();
    await s.page.locator('a[href*="wa.me"]').first().click();
    const mail = s.page.locator('a[href^="mailto:"]').first();
    if (await mail.count()) await mail.click();
    await s.waitFor('quote_cta_clicked');
    await s.waitFor('phone_clicked');
    await s.waitFor('whatsapp_clicked');
    if (await mail.count()) await s.waitFor('email_clicked');
    await s.page.waitForTimeout(500);
    assert.equal(s.named('quote_cta_clicked').length, 1);
    assert.equal(s.named('quote_cta_clicked')[0].properties.placement, 'main');
    assert.equal(s.named('phone_clicked').length, 1);
    assert.equal(s.named('phone_clicked')[0].properties.placement, 'header');
    assert.equal(s.named('whatsapp_clicked').length, 1);
    for (const e of [...s.named('phone_clicked'), ...s.named('whatsapp_clicked'), ...s.named('email_clicked')]) {
      assert.ok(!('href' in e.properties) && !('link' in e.properties), 'no link destination property');
    }
  } finally { await s.context.close(); }
});

test('form start, mocked success and no form values in any event', async () => {
  const s = await session();
  try {
    await s.page.goto(site + '/house-clearance-prices');
    await s.waitFor('$pageview');
    await s.page.locator('#contact-name').click();
    await fill(s.page);
    await s.page.locator('form button[type="submit"]').click();
    await s.page.getByText('Message sent', { exact: true }).waitFor();
    const [started] = await s.waitFor('quote_form_started');
    const submitted = await s.waitFor('quote_form_submitted');
    assert.equal(started.properties.enquiry_surface, 'website');
    assert.equal(submitted.length, 1);
    assert.equal(submitted[0].properties.enquiry_surface, 'website');
    assert.equal(s.named('quote_form_started').length, 1);
    const blob = JSON.stringify(s.events);
    for (const value of ['Synthetic test', '07000 000000', 'synthetic@example.invalid', 'Test location', 'Local mock only']) {
      assert.ok(!blob.includes(value), 'form value leaked: ' + value);
    }
  } finally { await s.context.close(); }
});

test('rejected and invalid submissions are recorded as failures, not enquiries', async () => {
  const s = await session({ apiStatus: 500 });
  try {
    await s.page.goto(site + '/house-clearance-prices');
    await s.waitFor('$pageview');
    // Whitespace passes the browser's required check but not the form's own validation.
    await s.page.locator('#contact-name').fill('Synthetic test');
    await s.page.locator('#contact-email').fill('synthetic@example.invalid');
    await s.page.locator('#contact-location').fill('   ');
    await s.page.locator('#contact-details').fill('   ');
    await s.page.locator('form button[type="submit"]').click();
    await s.waitFor('quote_form_submit_failed');
    await fill(s.page);
    await s.page.locator('form button[type="submit"]').click();
    await s.page.getByText('Mock failure', { exact: true }).waitFor();
    const failures = await s.waitFor('quote_form_submit_failed', 2);
    assert.deepEqual(failures.map(e => [e.properties.reason, e.properties.status_code]), [['validation', undefined], ['rejected', 500]]);
    assert.equal(s.named('quote_form_submitted').length, 0);
  } finally { await s.context.close(); }
});

test('test switch marks every event, removes the parameter and keeps Google away', async () => {
  const s = await session();
  try {
    await s.page.goto(site + '/house-clearance-prices?chc_test=1&utm_source=linkedin&utm_medium=organic_social&utm_campaign=organic_visibility&utm_content=page_bio&fbclid=PRIVATE');
    await s.waitFor('$pageview');
    assert.equal(new URL(s.page.url()).search, '?utm_source=linkedin&utm_medium=organic_social&utm_campaign=organic_visibility&utm_content=page_bio');
    await s.page.locator('main a[href="#quote"]').first().click();
    await s.waitFor('quote_cta_clicked');
    assert.ok(s.events.length >= 2);
    assert.ok(s.events.every(e => e.properties.chc_test_traffic === true), 'every event is marked');
    assert.equal(s.named('$pageview')[0].properties.utm_source, 'linkedin');
    assert.ok(!JSON.stringify(s.events).includes('PRIVATE'));
    assert.ok(!JSON.stringify(s.events).includes('chc_test='));
    assert.deepEqual(s.google, []);

    // Clearing the mark restores normal measurement in the same browser.
    await s.page.goto(site + '/?chc_test=0');
    await s.waitFor('$pageview', 2);
    const last = s.named('$pageview').at(-1);
    assert.equal(last.properties.chc_test_traffic, undefined);
    await s.page.waitForTimeout(300);
    assert.ok(s.google.length > 0, 'Google tag loads for an unmarked browser');
  } finally { await s.context.close(); }
});

test('withdrawing consent stops PostHog in the same tab', async () => {
  const s = await session();
  try {
    await s.page.goto(site + '/house-clearance-prices');
    await s.waitFor('$pageview');
    await s.page.getByRole('button', { name: /cookie settings/i }).click();
    await Promise.all([s.page.waitForEvent('load'), s.page.getByRole('button', { name: 'Reject optional cookies' }).click()]);
    const before = s.uploads.length;
    await s.page.locator('main a[href="#quote"]').first().click();
    await s.page.locator('#contact-name').click();
    await s.page.waitForTimeout(1500);
    assert.equal(s.uploads.length, before);
  } finally { await s.context.close(); }
});
