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
      return route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(status === 200 ? { ok: true } : { error: 'Mock email failure' }) });
    }
    return route.continue();
  });
  const page = await context.newPage();
  return { context, page, external, submissions, fail: () => { status = 502; } };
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
    await s.page.waitForFunction(() => window.dataLayer?.some(entry => entry[0] === 'event' && entry[1] === 'page_view'));
    const queue = await s.page.evaluate(() => window.dataLayer.map(entry => Array.from(entry)));
    assert.ok(queue.some(entry => entry[0] === 'config' && entry[1] === 'G-ESDPSCP5QB'));
    await s.page.goto(origin + '/ad-contact/thanks');
    await s.page.getByRole('heading', { name: 'Contact Received' }).waitFor();
    const conversions = await s.page.evaluate(() => (window.dataLayer ?? []).filter(entry => entry[0] === 'event' && entry[1] === 'conversion').length);
    assert.equal(conversions, 0);
  } finally { await s.context.close(); }
});
