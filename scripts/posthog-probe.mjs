// Shows what the PostHog SDK really sends from a real-looking browser, including
// unload beacons, which Playwright's own network events cannot see. Nothing is ingested.
//
//   node scripts/posthog-probe.mjs            live production site
//   node scripts/posthog-probe.mjs --local    this checkout's dist/ under the production hostname
//
// Chromium resolves eu.i.posthog.com (and, with --local, the site itself) to a local HTTPS
// server. That server records event, beacon and replay uploads and answers them locally.
// Read-only SDK requests (config, flags, recorder) are fetched from PostHog for it.
// The browser is headed: headless Chromium is treated as a bot by PostHog and sends nothing.
// Env: PH_DEBUG=1 for the SDK's console log, JOURNEY=submit to submit the form (API mocked),
// BROWSER_EXE=<path> to use an installed Chromium-based browser such as Edge.
import { chromium } from 'playwright'
import https from 'node:https'
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import os from 'node:os'
import { execFileSync } from 'node:child_process'

const local = process.argv.includes('--local')
const site = 'www.crawfordhouseclearance.co.uk'
const origin = 'https://' + site
const port = 8443
const dist = path.resolve('dist')
const t0 = Date.now()
const log = []
const stamp = () => ((Date.now() - t0) / 1000).toFixed(1)

function decode(buf, query) {
  let text
  try { text = zlib.gunzipSync(buf).toString() } catch { text = buf.toString() }
  if (text.startsWith('data=')) text = Buffer.from(decodeURIComponent(text.slice(5)), 'base64').toString()
  try {
    const body = JSON.parse(text)
    return Array.isArray(body) ? body : body.batch ?? [body]
  } catch { return [{ event: '<undecoded ' + text.length + ' bytes ' + query + '>' }] }
}

function describe(e) {
  const p = e.properties ?? {}
  const where = p.$current_url ? new URL(p.$current_url).pathname : ''
  const extra = e.event === '$autocapture' ? (p.$event_type ?? '') + ' "' + (p.$el_text ?? '').slice(0, 30) + '"'
    : Object.entries(p).filter(([k]) => !k.startsWith('$') && k !== 'token' && k !== 'distinct_id').map(([k, v]) => k + '=' + v).join(' ')
  return `${e.event} ${where} ${extra}`.trim()
}

function staticFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0]).replace(/\/$/, '') || '/'
  for (const candidate of [clean, clean + '.html', clean + '/index.html', '/index.html']) {
    const file = path.join(dist, candidate)
    if (file.startsWith(dist) && fs.existsSync(file) && fs.statSync(file).isFile()) return file
  }
}

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain', '.ico': 'image/x-icon', '.woff2': 'font/woff2' }

const certDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ph-probe-'))
execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', path.join(certDir, 'k.pem'), '-out', path.join(certDir, 'c.pem'), '-days', '1', '-subj', '/CN=probe'], { stdio: 'ignore', env: { ...process.env, MSYS_NO_PATHCONV: '1' } })

const server = https.createServer({ key: fs.readFileSync(path.join(certDir, 'k.pem')), cert: fs.readFileSync(path.join(certDir, 'c.pem')) }, async (req, res) => {
  const host = req.headers.host?.split(':')[0]
  if (process.env.PROBE_TRACE) log.push([stamp(), 'srv', req.method, host, req.url.slice(0, 60)])
  const url = new URL(req.url, 'https://' + host)
  const chunks = []
  for await (const c of req) chunks.push(c)
  const body = Buffer.concat(chunks)
  res.setHeader('Access-Control-Allow-Origin', req.headers.origin ?? '*')
  res.setHeader('Access-Control-Allow-Credentials', 'true')
  res.setHeader('Access-Control-Allow-Headers', req.headers['access-control-request-headers'] ?? '*')
  if (req.method === 'OPTIONS') return res.end()

  const proxied = host === site && url.pathname.startsWith('/chp/')
  const apiPath = proxied ? url.pathname.slice(4) : url.pathname
  if (host === 'eu.i.posthog.com' || proxied) {
    if (req.method === 'POST' && !apiPath.startsWith('/flags')) {
      const events = decode(body, url.search)
      if (process.env.PROBE_JSON) fs.appendFileSync(process.env.PROBE_JSON, events.map(e => JSON.stringify(e)).join('\n') + '\n')
      log.push([stamp(), 'RECEIVED', (proxied ? '/chp' : 'eu.i') + apiPath, events.map(describe).join(' | ').slice(0, 400)])
      res.setHeader('Content-Type', 'application/json')
      return res.end('{"status":1}')
    }
    const upstream = (/^\/(static|array)\//.test(apiPath) ? 'https://eu-assets.i.posthog.com' : 'https://eu.i.posthog.com') + apiPath + url.search
    const r = await fetch(upstream, { method: req.method, body: req.method === 'POST' ? body : undefined, headers: { 'content-type': req.headers['content-type'] ?? 'application/json', ...(req.headers.origin ? { origin: req.headers.origin } : {}) } })
    log.push([stamp(), 'upstream', req.method, apiPath, r.status])
    res.statusCode = r.status
    res.setHeader('Content-Type', r.headers.get('content-type') ?? 'application/octet-stream')
    return res.end(Buffer.from(await r.arrayBuffer()))
  }
  if (host === site && local) {
    const file = staticFile(url.pathname)
    if (!file) { res.statusCode = 404; return res.end() }
    res.setHeader('Content-Type', types[path.extname(file)] ?? 'application/octet-stream')
    return res.end(fs.readFileSync(file))
  }
  res.statusCode = 502
  res.end()
}).listen(port, '127.0.0.1')

const exe = process.env.BROWSER_EXE
const mapped = ['eu.i.posthog.com', ...(local ? [site] : [])].map(h => `MAP ${h} 127.0.0.1:${port}`).join(',')
const browser = await chromium.launch({
  headless: false,
  executablePath: exe,
  args: ['--disable-blink-features=AutomationControlled', `--host-resolver-rules=${mapped}`, '--ignore-certificate-errors',
    // The probe server is on loopback; stop Chrome treating the public site's calls to it as local-network access.
    '--disable-features=LocalNetworkAccessChecks,BlockInsecurePrivateNetworkRequests,PrivateNetworkAccessSendPreflights'],
})
const major = (await browser.version()).split('.')[0]
const context = await browser.newContext({
  userAgent: exe ? undefined : `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${major}.0.0.0 Safari/537.36`,
  serviceWorkers: 'block',
  ignoreHTTPSErrors: true,
})
await context.addCookies([{ name: 'chc_ads_consent', value: 'v1:accepted', domain: site, path: '/', secure: true, sameSite: 'Lax' }])
if (process.env.PH_DEBUG) await context.addInitScript(() => localStorage.setItem('ph_debug', 'true'))
// Google is never contacted: its loader is answered with an empty script.
await context.route(/googletagmanager|google-analytics|doubleclick|googleadservices/, route => route.fulfill({ status: 200, contentType: 'text/javascript', body: '' }))
// The enquiry API is never contacted: a successful response is returned locally.
await context.route('**/api/contact', route => route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }))

const page = await context.newPage()
page.on('response', r => { if (process.env.PROBE_TRACE && /posthog/.test(r.url())) log.push([stamp(), 'resp', r.status(), r.url().replace(/phc_[A-Za-z0-9]+/, 'TOKEN').slice(0, 90)]) })
page.on('requestfailed', r => { if (/posthog|chp/.test(r.url())) log.push([stamp(), 'FAILED', r.url().slice(0, 80), r.failure()?.errorText]) })
page.on('console', m => { if (process.env.PH_DEBUG && /posthog/i.test(m.text())) log.push([stamp(), 'console', m.text().slice(0, 140)]) })
const step = (s) => log.push([stamp(), 'STEP', s])

step('open /')
await page.goto(origin + '/' + (process.env.PROBE_QUERY ?? ''), { waitUntil: 'load' })
await page.waitForTimeout(3000)
step('move and scroll on home page')
for (let i = 0; i < 20; i++) await page.mouse.move(200 + i * 20, 300 + (i % 5) * 15)
await page.mouse.wheel(0, 600)
await page.waitForTimeout(8000)
step('click prices link on home page')
await page.locator('a[href="/house-clearance-prices"]').first().click()
await page.waitForLoadState('load')
await page.waitForTimeout(3000)
step('click #quote CTA in main')
await page.locator('main a[href="#quote"]').first().click()
await page.waitForTimeout(1000)
step('focus name field')
await page.locator('form input[name="name"]').first().click()
await page.waitForTimeout(1000)
if (process.env.JOURNEY === 'submit') {
  step('fill and submit (API mocked)')
  await page.fill('input[name="name"]', 'Probe Test')
  await page.fill('input[name="email"]', 'probe@example.invalid')
  await page.fill('input[name="propertyLocation"]', 'Falkirk')
  await page.fill('textarea[name="details"]', 'Synthetic probe, not a real enquiry')
  await page.locator('form button[type="submit"]').first().click()
  await page.waitForTimeout(2000)
}
step('click tel: link (navigation prevented)')
await page.evaluate(() => { document.addEventListener('click', e => { if (e.target.closest?.('a[href^="tel:"]')) e.preventDefault() }, true) })
await page.locator('a[href^="tel:"]').first().click()
await page.waitForTimeout(12000)
if (process.env.PROBE_DUMP) log.push([stamp(), 'DUMP', await page.evaluate(() => { const k = Object.keys(localStorage).find(x => x.includes('_posthog')); const v = JSON.parse(localStorage.getItem(k) || '{}'); return JSON.stringify(Object.fromEntries(Object.entries(v).filter(([n]) => /record|replay|remote|sess/i.test(n)))).slice(0, 1500) })])
step('leave site')
await page.goto('about:blank')
await page.waitForTimeout(2000)
await browser.close()
server.close()
fs.rmSync(certDir, { recursive: true, force: true })
for (const row of log) console.log(row.join(' | '))
