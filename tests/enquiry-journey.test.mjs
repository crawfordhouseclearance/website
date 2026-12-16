import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { chromium } from 'playwright';

const origin = 'http://127.0.0.1:4179';
let server;
let browser;

before(async () => {
  server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', '4179', '--strictPort'], { stdio: ['ignore', 'pipe', 'pipe'] });
  let ready = false;
  const waitForReady = new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Preview did not start within 15 seconds')), 15000);
    server.stdout.on('data', chunk => {
      // Vite colours its output in a terminal, which splits the URL with escape codes.
      if (chunk.toString().replace(/\u001b\[[0-9;]*m/g, '').includes(origin)) { ready = true; clearTimeout(timeout); resolve(); }
    });
    server.once('exit', () => { clearTimeout(timeout); if (!ready) reject(new Error('Preview exited before startup, possibly port already in use')); });
    server.once('error', reject);
  });
  await waitForReady;
  browser = await chromium.launch({ headless: true });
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

async function session() {
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const external = [];
  const submissions = [];
  let status = 200;
  let payload = '{"ok":true}';
  let pause = 0;
  await context.route('**/*', async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== origin) {
      if (/google-analytics|googletagmanager|posthog|doubleclick/.test(url.hostname)) external.push(url.origin);
      // Complete the Google loader locally so consented GA4 queue behaviour can be checked.
      if (url.hostname === 'www.googletagmanager.com') return route.fulfill({ status: 200, contentType: 'application/javascript', body: '' });
      return route.abort();
    }
    if (request.method() !== 'GET' && request.method() !== 'HEAD') {
      assert.equal(url.pathname, '/api/contact', 'Unexpected write is blocked');
      submissions.push(request.postDataJSON());
      if (pause) await new Promise(resolve => setTimeout(resolve, pause));
      return route.fulfill({ status, contentType: 'application/json', body: payload });
    }
    return route.continue();
  });
  const page = await context.newPage();
  return { context, page, external, submissions, fail: () => { status = 502; payload = '{"error":"Mock email failure"}'; }, mock: (code, body) => { status = code; payload = body; }, delay: (ms) => { pause = ms; } };
}

async function fill(page) {
  await page.locator('#contact-name').fill('Synthetic test');
  await page.locator('#contact-phone').fill('07000 000000');
  await page.locator('#contact-email').fill('synthetic@example.invalid');
  await page.locator('#contact-location').fill('Test location');
  await page.locator('#contact-type').selectOption('Probate / executry');
  await page.locator('#contact-timing').selectOption('Not sure yet');
  await page.locator('#contact-details').fill('Local mock only. No enquiry or email.');
}

test('homepage CTA, validation and mocked enquiry success', async () => {
  const s = await session();
  try {
    const response = await s.page.goto(origin);
    assert.equal(response.status(), 200);
    await s.page.getByRole('link', { name: 'Get a Quote', exact: true }).first().click();
    await s.page.locator('#contact-name').waitFor({ state: 'visible' });
    assert.equal(new URL(s.page.url()).hash, '#contact');
    await s.page.locator('form button[type="submit"]').click();
    assert.equal(s.submissions.length, 0);
    assert.equal(await s.page.locator('form').evaluate(form => form.checkValidity()), false);
    await fill(s.page);
    await s.page.locator('form button[type="submit"]').click();
    await s.page.getByText('Message sent', { exact: true }).waitFor();
    assert.equal(s.submissions.length, 1);
    assert.deepEqual(s.submissions[0], {
      name: 'Synthetic test',
      phone: '07000 000000',
      email: 'synthetic@example.invalid',
      propertyLocation: 'Test location',
      clearanceType: 'Probate / executry',
      timing: 'Not sure yet',
      details: 'Local mock only. No enquiry or email.',
    });
    assert.deepEqual(s.external, []);
  } finally { await s.context.close(); }
});

test('contact failure stays on form and mocked success reaches thanks', async () => {
  const s = await session();
  try {
    await s.page.goto(origin + '/ad-contact');
    await s.page.getByRole('heading', { name: 'Get a Free Quote' }).waitFor();
    await fill(s.page);
    s.fail();
    await s.page.locator('form button[type="submit"]').click();
    await s.page.getByText('Mock email failure', { exact: true }).waitFor();
    assert.equal(new URL(s.page.url()).pathname, '/ad-contact');
    // A fresh isolated context uses the success mock.
  } finally { await s.context.close(); }
  const success = await session();
  try {
    await success.page.goto(origin + '/ad-contact');
    await fill(success.page);
    await success.page.locator('form button[type="submit"]').click();
    await success.page.waitForURL('**/ad-contact/thanks');
    await success.page.getByRole('heading', { name: 'Contact Received' }).waitFor();
    assert.equal(success.submissions.length, 1);
    assert.deepEqual(success.external, []);
  } finally { await success.context.close(); }
});

test('reject blocks measurement; consent loads GA4; direct thanks does not convert', async () => {
  const s = await session();
  try {
    await s.page.goto(origin + '/ad-contact');
    assert.deepEqual(s.external, []);
    await s.page.getByRole('button', { name: 'Reject optional cookies' }).click();
    await s.page.reload();
    await s.page.getByRole('heading', { name: 'Get a Free Quote' }).waitFor();
    assert.deepEqual(s.external, []);
    // Use the real settings control to change consent.
    await s.page.getByRole('button', { name: /cookie settings/i }).click();
    await s.page.getByRole('button', { name: 'Accept optional cookies' }).click();
    await s.page.waitForFunction(() => window.dataLayer?.some(entry => entry[0] === 'config' && entry[1] === 'G-ESDPSCP5QB'));
    const queue = await s.page.evaluate(() => window.dataLayer.map(entry => Array.from(entry)));
    assert.ok(queue.some(entry => entry[0] === 'config' && entry[1] === 'G-ESDPSCP5QB'));
    await s.page.goto(origin + '/ad-contact/thanks');
    await s.page.getByRole('heading', { name: 'Contact Received' }).waitFor();
    const conversions = await s.page.evaluate(() => (window.dataLayer ?? []).filter(entry => entry[0] === 'event' && entry[1] === 'conversion').length);
    assert.equal(conversions, 0);
  } finally { await s.context.close(); }
});

async function accept(page) {
  await page.getByRole('button', { name: 'Accept optional cookies' }).click();
  await page.waitForFunction(() => window.dataLayer?.some(entry => entry[0] === 'config' && entry[1] === 'G-ESDPSCP5QB'));
}

async function commands(page) {
  return page.evaluate(() => (window.dataLayer ?? []).map(entry => Array.from(entry)));
}

const only = (queue, event) => queue.filter(entry => entry[0] === 'event' && entry[1] === event);

test('one consented lead after explicit server success despite double/repeated submits', async () => {
  const s = await session();
  try {
    await s.page.goto(origin + '/');
    await accept(s.page);
    const button = s.page.locator('form button[type="submit"]');
    await button.click();
    assert.equal(s.submissions.length, 0);
    assert.equal(only(await commands(s.page), 'generate_lead').length, 0);
    await fill(s.page);
    s.delay(250);
    await s.page.locator('form').evaluate(form => { form.requestSubmit(); form.requestSubmit(); });
    await s.page.getByText('Message sent', { exact: true }).waitFor();
    await s.page.getByText('Message sent', { exact: true }).click();
    assert.equal(s.submissions.length, 1);
    const queue = await commands(s.page);
    assert.deepEqual(only(queue, 'generate_lead'), [['event', 'generate_lead', {
      send_to: 'G-ESDPSCP5QB', enquiry_surface: 'website',
    }]]);
    assert.equal(only(queue, 'conversion').length, 0);
    assert.doesNotMatch(JSON.stringify(queue), /example\.invalid|Test location|07000|No enquiry/);
    await s.page.reload();
    await s.page.waitForFunction(() => window.dataLayer?.some(e => e[0] === 'config'));
    assert.equal(only(await commands(s.page), 'generate_lead').length, 0);
  } finally { await s.context.close(); }
});

test('500, 200 with ok:false and 200 with broken JSON do not count; retry success counts once', async () => {
  const s = await session();
  try {
    await s.page.goto(origin + '/ad-contact');
    await accept(s.page);
    await fill(s.page);
    const button = s.page.locator('form button[type="submit"]');
    for (const [status, body] of [[502, '{"error":"Mock email failure"}'], [200, '{"ok":false,"error":"Mock email failure"}'], [200, '<html>not JSON</html>']]) {
      s.mock(status, body);
      await button.click();
      await s.page.getByText(/Mock email failure|couldn't send your enquiry/i).first().waitFor();
      assert.equal(new URL(s.page.url()).pathname, '/ad-contact');
      assert.equal(only(await commands(s.page), 'generate_lead').length, 0);
      assert.equal(only(await commands(s.page), 'conversion').length, 0);
    }
    s.mock(200, '{"ok":true}');
    await button.click();
    await s.page.waitForURL('**/ad-contact/thanks');
    const queue = await commands(s.page);
    assert.deepEqual(only(queue, 'generate_lead'), [['event', 'generate_lead', {
      send_to: 'G-ESDPSCP5QB', enquiry_surface: 'ad_contact',
    }]]);
    assert.deepEqual(only(queue, 'conversion'), [['event', 'conversion', {
      send_to: 'AW-18178004943/6xNrCOKLyu4cEM-v-dtD', value: 1, currency: 'GBP',
    }]]);
    await s.page.goBack();
    await s.page.goForward();
    assert.equal(only(await commands(s.page), 'generate_lead').length, 1);
    assert.equal(only(await commands(s.page), 'conversion').length, 1);
    await s.page.reload();
    assert.equal(only(await commands(s.page), 'conversion').length, 0);
  } finally { await s.context.close(); }
});

test('a rejected visitor can submit without tracking; later consent does not backfill', async () => {
  const s = await session();
  try {
    await s.page.goto(origin + '/?utm_source=nextdoor&utm_medium=organic_social&utm_campaign=organic_visibility');
    await s.page.getByRole('button', { name: 'Reject optional cookies' }).click();
    await fill(s.page);
    await s.page.locator('form button[type="submit"]').click();
    await s.page.getByText('Message sent', { exact: true }).waitFor();
    assert.equal(s.submissions.length, 1);
    assert.deepEqual(await commands(s.page), []);
    assert.equal(await s.page.evaluate(() => sessionStorage.getItem('chc_organic_attribution')), null);
    assert.deepEqual(s.external, []);
    await s.page.getByRole('button', { name: /cookie settings/i }).click();
    await accept(s.page);
    assert.equal(only(await commands(s.page), 'generate_lead').length, 0);
  } finally { await s.context.close(); }
});

test('approved UTMs carry across navigations, while unsupported values and raw personal data do not', async () => {
  const s = await session();
  try {
    await s.page.goto(origin + '/?utm_source=facebook&utm_medium=organic_social&utm_campaign=clearance_advice_2027q1&utm_content=group_banknock_banter_post01&email=synthetic%40example.invalid&gclid=opaque_ads_sample_123');
    await accept(s.page);
    assert.doesNotMatch(s.page.url(), /synthetic|email=/);
    assert.match(s.page.url(), /gclid=opaque_ads_sample_123/);
    await s.page.goto(origin + '/ad-contact');
    await s.page.waitForFunction(() => window.dataLayer?.some(e => e[0] === 'config'));
    await fill(s.page);
    await s.page.locator('form button[type="submit"]').click();
    await s.page.waitForURL('**/ad-contact/thanks');
    const queue = await commands(s.page);
    assert.deepEqual(only(queue, 'generate_lead')[0][2], {
      send_to: 'G-ESDPSCP5QB', enquiry_surface: 'ad_contact',
      chc_utm_source: 'facebook', chc_utm_medium: 'organic_social',
      chc_utm_campaign: 'clearance_advice_2027q1', chc_utm_content: 'group_banknock_banter_post01',
    });
    assert.doesNotMatch(JSON.stringify(queue), /example\.invalid|opaque_ads_sample|Test location/);
    assert.equal(Object.hasOwn(s.submissions[0], 'utm_source'), false);
    assert.equal(only(queue, 'page_view').length, 0, 'No manual GA4 page view in any SPA route');
    assert.equal(queue.filter(e => e[0] === 'config' && e[1] === 'G-ESDPSCP5QB').length, 1);
  } finally { await s.context.close(); }

  const unrecognised = await session();
  try {
    await unrecognised.page.goto(origin + '/?utm_source=facebook&utm_medium=organic_social&utm_campaign=recipient_slug&utm_content=some_person');
    await accept(unrecognised.page);
    assert.equal(new URL(unrecognised.page.url()).search, '');
    assert.equal(await unrecognised.page.evaluate(() => sessionStorage.getItem('chc_organic_attribution')), null);
  } finally { await unrecognised.context.close(); }
});

test('the live LinkedIn Company Page website link is attributed to its lead', async () => {
  // Exact URL saved on the LinkedIn Company Page, read back signed out on 16 Dec 2026.
  const linkedInBio = '/?utm_source=linkedin&utm_medium=organic_social&utm_campaign=organic_visibility&utm_content=page_bio';
  const s = await session();
  try {
    await s.page.goto(origin + linkedInBio);
    await accept(s.page);
    assert.equal(new URL(s.page.url()).search, linkedInBio.slice(1));
    await s.page.goto(origin + '/ad-contact');
    await s.page.waitForFunction(() => window.dataLayer?.some(e => e[0] === 'config'));
    await fill(s.page);
    await s.page.locator('form button[type="submit"]').click();
    await s.page.waitForURL('**/ad-contact/thanks');
    assert.deepEqual(only(await commands(s.page), 'generate_lead')[0][2], {
      send_to: 'G-ESDPSCP5QB', enquiry_surface: 'ad_contact',
      chc_utm_source: 'linkedin', chc_utm_medium: 'organic_social',
      chc_utm_campaign: 'organic_visibility', chc_utm_content: 'page_bio',
    });
  } finally { await s.context.close(); }

  const wrongMedium = await session();
  try {
    await wrongMedium.page.goto(origin + '/?utm_source=linkedin&utm_medium=social&utm_campaign=organic_visibility&utm_content=page_bio');
    await accept(wrongMedium.page);
    assert.equal(new URL(wrongMedium.page.url()).search, '');
  } finally { await wrongMedium.context.close(); }
});

test('contact links record intent only, never an enquiry or Ads conversion', async () => {
  const s = await session();
  try {
    await s.page.goto(origin + '/');
    await accept(s.page);
    // Clicks bubble through the real listener; native dialler/WhatsApp is prevented.
    await s.page.evaluate(() => document.addEventListener('click', event => event.preventDefault()));
    for (const href of ['tel:', 'https://wa.me', '#contact']) {
      await s.page.locator('a[href^="' + href + '"]').first().evaluate(a => a.click());
    }
    const queue = await commands(s.page);
    for (const event of ['phone_click', 'whatsapp_click', 'quote_cta_click']) assert.equal(only(queue, event).length, 1);
    assert.equal(only(queue, 'generate_lead').length, 0);
    assert.equal(only(queue, 'conversion').length, 0);
    await s.page.goto(origin + '/privacy');
    await s.page.waitForFunction(() => window.dataLayer?.some(e => e[0] === 'config'));
    await s.page.evaluate(() => document.addEventListener('click', event => event.preventDefault()));
    await s.page.locator('a[href^="mailto:"]').first().evaluate(a => a.click());
    const emailQueue = await commands(s.page);
    assert.equal(only(emailQueue, 'email_click').length, 1);
    assert.doesNotMatch(JSON.stringify(emailQueue), /mailto:|gary@/);
    assert.equal(s.submissions.length, 0);
  } finally { await s.context.close(); }
});

test('service-page #quote buttons record quote intent only after consent, never a lead', async () => {
  const s = await session();
  try {
    await s.page.goto(origin + '/house-clearance-prices');
    await s.page.getByRole('button', { name: 'Reject optional cookies' }).click();
    await s.page.evaluate(() => document.addEventListener('click', event => event.preventDefault()));
    await s.page.locator('main a[href="#quote"]').first().evaluate(a => a.click());
    assert.equal(only(await commands(s.page), 'quote_cta_click').length, 0);
    assert.deepEqual(s.external, []);

    await s.page.goto(origin + '/house-clearance-falkirk');
    await s.page.getByRole('button', { name: /cookie settings/i }).click();
    await accept(s.page);
    await s.page.evaluate(() => document.addEventListener('click', event => event.preventDefault()));
    await s.page.locator('main a[href="#quote"]').first().evaluate(a => a.click());
    const queue = await commands(s.page);
    const intents = only(queue, 'quote_cta_click');
    assert.equal(intents.length, 1);
    assert.equal(intents[0][2].placement, 'main');
    assert.equal(only(queue, 'generate_lead').length, 0);
    assert.equal(only(queue, 'conversion').length, 0);
    assert.equal(s.submissions.length, 0);
  } finally { await s.context.close(); }
});

test('withdrawing consent retires tracking in both tabs; new activity causes no optional requests', async () => {
  const s = await session();
  try {
    const url = origin + '/?utm_source=nextdoor&utm_medium=organic_social&utm_campaign=organic_visibility';
    await s.page.goto(url);
    await accept(s.page);
    const second = await s.context.newPage();
    await second.goto(url);
    await second.waitForFunction(() => window.dataLayer?.some(e => e[0] === 'config'));
    await s.page.evaluate(() => {
      document.cookie = '_ga=test; Path=/';
      document.cookie = '_ga_ESDPSCP5QB=test; Path=/';
      document.cookie = '_gcl_au=test; Path=/';
    });
    assert.ok((await s.context.cookies()).some(c => c.name === '_ga'));
    const before = s.external.length;
    await s.page.getByRole('button', { name: /cookie settings/i }).click();
    await Promise.all([
      s.page.waitForEvent('load'),
      second.waitForEvent('load'),
      s.page.getByRole('button', { name: 'Reject optional cookies' }).click(),
    ]);
    for (const page of [s.page, second]) {
      assert.deepEqual(await commands(page), []);
      assert.equal(await page.evaluate(() => sessionStorage.getItem('chc_organic_attribution')), null);
      await page.locator('#contact-name').fill('Synthetic after withdrawal');
      await page.locator('a[href^="tel:"]').first().evaluate(a => {
        a.addEventListener('click', e => e.preventDefault(), { once: true });
        a.click();
      });
    }
    assert.ok(!(await s.context.cookies()).some(c => /^_ga|^_gcl_/.test(c.name)));
    assert.equal(s.external.length, before);
  } finally { await s.context.close(); }
});

test('consent granted during an in-flight unconsented enquiry does not backfill it', async () => {
  const s = await session();
  try {
    await s.page.goto(origin + '/');
    await s.page.getByRole('button', { name: 'Reject optional cookies' }).click();
    await fill(s.page);
    s.delay(800);
    await s.page.locator('form button[type="submit"]').click();
    await s.page.getByRole('button', { name: /cookie settings/i }).click();
    await accept(s.page);
    await s.page.getByText('Message sent', { exact: true }).waitFor();
    assert.equal(s.submissions.length, 1);
    assert.equal(only(await commands(s.page), 'generate_lead').length, 0);
  } finally { await s.context.close(); }
});
