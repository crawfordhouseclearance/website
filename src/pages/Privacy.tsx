import { useEffect } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { applyPageMeta } from "../seo/pageMeta";

export default function Privacy() {
  useEffect(() => {
    applyPageMeta("privacy");
  }, []);

  return (
    <>
      <Header />

      <main>
        <section className="py-24">
          <div className="max-w-4xl mx-auto px-6 text-left">
            <p className="text-xs text-text-muted mb-8">Last updated: 30 September 2026</p>

            <h1 className="text-3xl font-semibold text-white mb-10">Privacy policy</h1>

            <div className="space-y-10 text-sm text-text-muted leading-relaxed">
            <section>
              <h2 className="text-lg font-semibold text-text-main mb-3">Who we are</h2>
              <p>
                Crawford House Clearance clears homes and other properties in
                Falkirk, Stirling and across Central Scotland. This notice
                explains how we handle personal information when you contact us
                or use this website.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-text-main mb-3">
                What information we collect
              </h2>
              <p className="mb-3">The information we receive depends on how you get in touch.</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <span className="text-text-main">Contact details</span> can include your name, phone number and email address when you call, email, message us on WhatsApp or use our quote form.
                </li>
                <li>
                  <span className="text-text-main">Enquiry details</span> can include the property location, the type of clearance, dates, access and anything else you tell us when you ask for a quote or arrange the work.
                </li>
                <li>
                  <span className="text-text-main">Photos</span> you send for an estimate, for example by WhatsApp, may come with captions or descriptions. We receive those too.
                </li>
                <li>
                  <span className="text-text-main">Technical data</span> includes your IP address and browser type. Your browser and device share these details with our hosting provider to load the site.
                </li>
              </ul>
              <p className="mt-3">
                When you use the &quot;Get a Quote&quot; form, the website
                emails your enquiry to Crawford House Clearance and sends an
                automatic confirmation to your email address. We use the details
                to respond to your enquiry. This site has no separate customer
                accounts or online payments.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-text-main mb-3">
                How we use your information
              </h2>
              <p className="mb-3">We use your details to deal with your enquiry and carry out the work.</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>We answer enquiries and give quotes.</li>
                <li>We arrange and carry out the clearance work you ask for.</li>
                <li>We contact you about the job, including dates and access.</li>
                <li>We meet our legal and regulatory obligations, including
                    keeping waste carrier records where required.</li>
              </ul>
              <p className="mt-3">
                Under UK data protection law, we rely on appropriate bases such as taking
                steps at your request before a contract, performing a contract with you, our
                legitimate interests in running a small business and responding to
                customers, and legal obligations where they apply. We do not use your
                information for automated decision-making or profiling.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-text-main mb-3">
                How long we keep it
              </h2>
              <p>
                We keep enquiry and job details only as long as we need them to
                reply, carry out the work, deal with follow-up questions and
                meet legal or accounting requirements. We delete or securely
                dispose of information we no longer need.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-text-main mb-3">
                Who we share it with
              </h2>
              <p>
                We do not sell your personal information. We only share it when
                necessary, for example with waste or recycling facilities to
                carry out a clearance, with professional advisers when required,
                or with regulators or law enforcement when the law requires it.
                If you use WhatsApp or email, the provider&rsquo;s own terms and
                privacy notice also apply to your messages.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-text-main mb-3">
                Photos and property information
              </h2>
              <p>
                We use the photos and descriptions you send to see what needs
                clearing, give you an estimate or plan the work. Only share
                details you&rsquo;re comfortable sending.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-text-main mb-3">Your rights</h2>
              <p className="mb-3">
                You have rights under UK data protection law, including to request access to
                your personal data, correction of inaccurate data, and erasure or
                restriction in certain circumstances. You may also object to some
                processing and, where processing is based on consent, withdraw consent at
                any time (without affecting the lawfulness of processing before withdrawal).
              </p>
              <p>
                If you&rsquo;re concerned about how we use your data, you can
                complain to the Information Commissioner&rsquo;s Office (ICO) at{" "}
                <a
                  href="https://ico.org.uk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-main underline underline-offset-2 hover:text-white"
                >
                  ico.org.uk
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-text-main mb-3">
                Cookies and website data
              </h2>
              <p>
                Google Analytics, Google Ads measurement and PostHog only run if
                you accept optional cookies. Google Analytics and PostHog show
                us how visitors use the site. PostHog may record visits and
                create heatmaps to help us spot problems. It masks form entries
                in replays, and our settings remove IP addresses from event
                data. We do not use PostHog to identify visitors by name or
                email. Google Ads measurement helps us see whether ads lead to
                enquiries or conversions. If you reject optional cookies, none
                of this measurement runs. We use a first-party cookie to
                remember your choice. You can change it at any time using Cookie
                settings in the footer. Google and PostHog may use cookies or
                similar technologies depending on your browser, device and
                settings.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-text-main mb-3">Contact us</h2>
              <p className="mb-3">
                You can ask us about privacy or contact us to exercise your rights.
              </p>
              <p className="text-text-main">
                Crawford House Clearance
                <br />
                Email:{" "}
                <a
                  href="mailto:gary@crawfordhouseclearance.co.uk"
                  className="underline underline-offset-2 hover:text-white"
                >
                  gary@crawfordhouseclearance.co.uk
                </a>
                <br />
                Phone:{" "}
                <a href="tel:07459420152" className="underline underline-offset-2 hover:text-white">
                  07459 420152
                </a>
              </p>
            </section>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
