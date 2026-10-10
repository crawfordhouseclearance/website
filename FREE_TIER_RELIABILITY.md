# Enquiry reliability checks, 10 October 2026

Run `npm run build`, `npm run lint`, then `npm run test:journey`. The browser checks use pinned Playwright and its installed Chromium. If a fresh workstation has no browser, install it explicitly with `npx playwright install chromium` before running the tests.

The runner starts Vite preview on `127.0.0.1:4179`, refuses an occupied port and closes its own browser and preview process tree after the run. All non-local requests are aborted or fulfilled locally. Every form POST is intercepted before it reaches an API. Synthetic data uses `example.invalid`. No real email is sent, no photographs are uploaded, and no production enquiry or analytics event is created.

Coverage includes homepage rendering, the main quote CTA, required-field validation, contact-page rendering, mocked email failure, mocked success and thank-you navigation. Consent checks cover undecided and rejected visitors, consented GA4 configuration/pageview queueing and no conversion on a direct thank-you visit. This proves local behaviour, not Resend delivery, live Vercel rewrites or GA4 ingestion. The Google loader is fulfilled with an empty local script so its queue can be inspected without contacting Google. PostHog's production-host guard prevents capture on localhost.

The repository already has consent-gated GA4 and EU PostHog. Commit `da41566` corrected the Google tag loader to queue native Arguments objects. Existing PostHog events cover quote CTA, form start, form submission, telephone and WhatsApp. No second analytics service is needed. A live GA4 receipt still needs an authorised property-level inspection; source and mocked tests do not establish that reports contain events.

The lockfile updates only React Router and React Router DOM from 7.14.0 to 7.18.4 within the existing version range. This removes both high-severity runtime audit findings. Build and enquiry tests pass after the update. Three moderate runtime findings remain in Resend, svix and uuid. The full dependency audit still includes development-tool findings. The existing lint failure is an explicit `any` in `src/components/BeforeAfter.tsx`, which this task leaves unchanged.

Do not deploy these changes or push the active main branch during this task. The new files, development-only browser dependency and scoped router update are committed locally. Production scripts, consent, form submission and Resend routing are unchanged.

Checkly can add monitoring from outside the home network, but existing Uptime Kuma and local browser checks cover much of the need. Its published Hobby limits were checked, while explicit free-plan commercial permission was not conclusively established. Do not activate it until that point is resolved and Gary approves the account. If adopted, mock `/api/contact`, use one browser run hourly from one location, block unrelated writes and disable production analytics during checks. This tests the public journey without proving email delivery.

Tally is not a justified form replacement. The existing form and Resend integration already deliver enquiries; photographic enquiries use WhatsApp. Tally would introduce another processor and photo-retention obligation. Branding removal and automatic retention controls are paid features.
