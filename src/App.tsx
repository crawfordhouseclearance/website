import { useEffect } from "react"
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"
import { applyPageMeta } from "./seo/pageMeta"
import Header from "./components/Header"
import Hero from "./components/Hero"
import Footer from "./components/Footer"
import CookieConsentBanner from "./components/CookieConsentBanner"
import {
  AdsConsentProvider,
  trackAnalyticsPageView,
  useAdsConsent,
} from "./consent/adsConsent"

import Services from "./sections/Services"
import Jobs from "./sections/Jobs"
import MeetGary from "./sections/MeetGary"
import PriceGuide from "./sections/PriceGuide"
import WorkingWithProfessionals from "./sections/WorkingWithProfessionals"
import Contact from "./sections/Contact"
import Privacy from "./pages/Privacy"
import EbayAuthAccepted from "./pages/EbayAuthAccepted"
import EbayAuthDeclined from "./pages/EbayAuthDeclined"
import AdContact from "./pages/AdContact"
import AdContactThanks from "./pages/AdContactThanks"
import ProbateHouseClearance from "./pages/ProbateHouseClearance"
import NotFound from "./pages/NotFound"
import FalkirkHouseClearance from "./pages/FalkirkHouseClearance"
import StirlingHouseClearance from "./pages/StirlingHouseClearance"
import CumbernauldHouseClearance from "./pages/CumbernauldHouseClearance"
import CoatbridgeHouseClearance from "./pages/CoatbridgeHouseClearance"
import ExecutryClearanceGuide from "./pages/ExecutryClearanceGuide"
import About from "./pages/About"
import KirkintillochHouseClearance from "./pages/KirkintillochHouseClearance"
import CommercialClearance from "./pages/CommercialClearance"
import HouseClearance from "./pages/HouseClearance"
import LandlordEndOfTenancyClearance from "./pages/LandlordEndOfTenancyClearance"
import Professionals from "./pages/Professionals"

const homepageSectionIds = new Set([
  "probate",
  "domestic",
  "commercial",
  "jobs",
  "contact",
])

/** JSON-LD for `/` only (see Home); business details match site copy and public assets. */
function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.crawfordhouseclearance.co.uk/#business",
    name: "Crawford House Clearance",
    founder: { "@type": "Person", name: "Gary Crawford" },
    foundingDate: "2025",
    url: "https://www.crawfordhouseclearance.co.uk/",
    telephone: "+447459420152",
    email: "gary@crawfordhouseclearance.co.uk",
    logo: "https://www.crawfordhouseclearance.co.uk/images/web/logo.png",
    image: "https://www.crawfordhouseclearance.co.uk/images/web/home-hero-house-clearance.webp",
    areaServed: [
      "Falkirk",
      "Stirling",
      "Cumbernauld",
      "Kilsyth",
      "Denny",
      "Bonnybridge",
      "Larbert",
      "Grangemouth",
      "Bo'ness",
      "Linlithgow",
      "Kirkintilloch",
      "Lenzie",
      "Bishopbriggs",
      "Bearsden",
      "Milngavie",
      "Coatbridge",
      "Airdrie",
      "Chryston",
      "Stepps",
      "Moodiesburn",
      "Muirhead",
      "Central Scotland",
    ],
    serviceType: [
      "Probate and executry house clearance",
      "Full house clearance",
      "Partial house clearance",
      "Commercial clearance",
    ],
    sameAs: ["https://wa.me/447459420152", "https://g.page/r/CXvdBIDOcPqiEAE/"],
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

function Home() {
  const { hash } = useLocation()

  useEffect(() => {
    applyPageMeta("home")
  }, [])

  useEffect(() => {
    const sectionId = hash.slice(1)

    if (!homepageSectionIds.has(sectionId)) return

    const target = document.getElementById(sectionId)

    if (!target) return

    const frame = window.requestAnimationFrame(() => {
      target.scrollIntoView()
    })

    return () => window.cancelAnimationFrame(frame)
  }, [hash])

  return (
    <>
      <LocalBusinessJsonLd />
      <Header />

      <main>

        <Hero />

        <Services />

        <Jobs />

        <MeetGary />

        <PriceGuide />

        <WorkingWithProfessionals />

        <Contact />

      </main>

      <Footer />
    </>
  )
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/house-clearance" element={<HouseClearance />} />
      <Route path="/probate-house-clearance" element={<ProbateHouseClearance />} />
      <Route path="/house-clearance-falkirk" element={<FalkirkHouseClearance />} />
      <Route path="/house-clearance-stirling" element={<StirlingHouseClearance />} />
      <Route path="/house-clearance-cumbernauld" element={<CumbernauldHouseClearance />} />
      <Route path="/house-clearance-coatbridge" element={<CoatbridgeHouseClearance />} />
      <Route path="/executry-house-clearance-guide" element={<ExecutryClearanceGuide />} />
      <Route path="/house-clearance-kirkintilloch" element={<KirkintillochHouseClearance />} />
      <Route path="/commercial-clearance" element={<CommercialClearance />} />
      <Route
        path="/landlord-end-of-tenancy-clearance"
        element={<LandlordEndOfTenancyClearance />}
      />
      <Route path="/professionals" element={<Professionals />} />
      <Route path="/about" element={<About />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/ad-contact" element={<AdContact />} />
      <Route path="/ad-contact/thanks" element={<AdContactThanks />} />
      <Route path="/ebay/auth/accepted" element={<EbayAuthAccepted />} />
      <Route path="/ebay/auth/declined" element={<EbayAuthDeclined />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

function GoogleMeasurementRouteTracker() {
  const { pathname, search } = useLocation()
  const { consent } = useAdsConsent()

  useEffect(() => {
    if (consent !== "accepted") return

    const frame = window.requestAnimationFrame(() => {
      trackAnalyticsPageView()
    })

    return () => window.cancelAnimationFrame(frame)
  }, [consent, pathname, search])

  return null
}

export function AppContent() {
  return (
    <AdsConsentProvider>
      <AppRoutes />
      <GoogleMeasurementRouteTracker />
      <CookieConsentBanner open={false} onChoice={() => undefined} showWhenUndecided />
    </AdsConsentProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
