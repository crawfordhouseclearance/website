// Checks the prerendered build (`npm run build` first) for search essentials:
// sitemap/canonical agreement, routing, one business identity, FAQ schema that
// matches the visible FAQs, and that no street address is ever published.
import { test } from "node:test"
import assert from "node:assert/strict"
import { readFile, readdir } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const dist = path.join(root, "dist")
const ORIGIN = "https://www.crawfordhouseclearance.co.uk"
const BUSINESS_ID = `${ORIGIN}/#business`

const sitemap = await readFile(path.join(root, "public/sitemap.xml"), "utf8")
const sitemapEntries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => ({
  loc: block.match(/<loc>([^<]+)<\/loc>/)[1],
  lastmod: block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
}))

function htmlFileFor(url) {
  const pathname = new URL(url).pathname
  return path.join(dist, pathname === "/" ? "index.html" : `${pathname.slice(1)}.html`)
}

function jsonLdBlocks(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(
    ([, json]) => JSON.parse(json),
  )
}

function flatten(node, out = []) {
  if (Array.isArray(node)) node.forEach((item) => flatten(item, out))
  else if (node && typeof node === "object") {
    out.push(node)
    Object.values(node).forEach((value) => flatten(value, out))
  }
  return out
}

const pages = await Promise.all(
  sitemapEntries.map(async (entry) => {
    const html = await readFile(htmlFileFor(entry.loc), "utf8")
    return { ...entry, html, nodes: flatten(jsonLdBlocks(html)) }
  }),
)

test("every sitemap URL is prerendered, indexable and self-canonical with a lastmod", () => {
  assert.ok(pages.length >= 15)
  for (const page of pages) {
    const canonical = page.html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
    assert.equal(canonical, page.loc, `canonical for ${page.loc}`)
    assert.match(page.html, /<meta name="robots" content="index, follow"/, page.loc)
    assert.match(page.lastmod ?? "", /^\d{4}-\d{2}-\d{2}$/, `lastmod for ${page.loc}`)
  }
})

test("titles and descriptions are present and unique", () => {
  const titles = pages.map((page) => page.html.match(/<title>([^<]+)<\/title>/)?.[1])
  const descriptions = pages.map(
    (page) => page.html.match(/<meta\s+name="description"\s+content="([^"]+)"/)?.[1],
  )
  assert.ok(titles.every(Boolean) && descriptions.every(Boolean))
  assert.equal(new Set(titles).size, titles.length, "duplicate title")
  assert.equal(new Set(descriptions).size, descriptions.length, "duplicate description")
})

test("every sitemap URL has a Vercel rewrite and a _redirects entry", async () => {
  const vercel = JSON.parse(await readFile(path.join(root, "vercel.json"), "utf8"))
  const redirects = await readFile(path.join(root, "public/_redirects"), "utf8")
  for (const { loc } of pages) {
    const pathname = new URL(loc).pathname
    if (pathname === "/") continue
    assert.ok(vercel.rewrites.some((rule) => rule.source === pathname), `vercel rewrite ${pathname}`)
    assert.match(redirects, new RegExp(`^${pathname}\\s`, "m"), `_redirects ${pathname}`)
  }
})

test("all business references share one @id, and the full entity is on / and /about", () => {
  for (const page of pages) {
    for (const node of page.nodes.filter((item) => item["@type"] === "LocalBusiness")) {
      assert.equal(node["@id"], BUSINESS_ID, `LocalBusiness @id on ${page.loc}`)
    }
    for (const node of page.nodes.filter((item) => item.provider)) {
      assert.equal(node.provider["@id"], BUSINESS_ID, `provider on ${page.loc}`)
    }
  }
  for (const loc of [`${ORIGIN}/`, `${ORIGIN}/about`]) {
    const entity = pages
      .find((page) => page.loc === loc)
      .nodes.find((node) => node["@id"] === BUSINESS_ID && node.sameAs)
    assert.ok(entity, `full entity on ${loc}`)
    assert.equal(entity.identifier.value, "WCR/R/3023449")
    assert.ok(entity.areaServed.includes("Alloa") && entity.areaServed.includes("Camelon"))
    assert.ok(entity.sameAs.length >= 4)
    assert.ok(entity.sameAs.includes("https://www.linkedin.com/company/crawford-house-clearance/"), `LinkedIn sameAs on ${loc}`)
  }
})

test("FAQ schema matches the visible FAQs on every page that has them", () => {
  for (const page of pages) {
    const visible = (page.html.match(/<details/g) ?? []).length
    const faqPage = page.nodes.find((node) => node["@type"] === "FAQPage")
    if (visible === 0) {
      assert.equal(faqPage, undefined, page.loc)
      continue
    }
    assert.ok(faqPage, `FAQPage on ${page.loc}`)
    assert.equal(faqPage.mainEntity.length, visible, `FAQ count on ${page.loc}`)
    for (const question of faqPage.mainEntity) {
      const escaped = question.name.replaceAll("&", "&amp;").replaceAll("'", "&#x27;")
      assert.ok(page.html.includes(escaped), `visible question "${question.name}" on ${page.loc}`)
    }
  }
})

test("the prices page and town pages show the approved typical prices", () => {
  for (const slug of [
    "house-clearance-prices",
    "house-clearance-falkirk",
    "house-clearance-stirling",
    "house-clearance-cumbernauld",
    "house-clearance-coatbridge",
    "house-clearance-kirkintilloch",
  ]) {
    const page = pages.find((item) => item.loc === `${ORIGIN}/${slug}`)
    for (const price of ["from £150", "£300 to £600", "£450 to £900", "£700 to £1,400", "from £1,200"]) {
      assert.ok(page.html.includes(price), `${price} on ${slug}`)
    }
    assert.ok(page.html.includes('href="/house-clearance-prices"') || slug === "house-clearance-prices", slug)
  }
})

test("no street address or home postcode is published anywhere in the build", async () => {
  const files = (await readdir(dist, { recursive: true })).filter((file) => /\.(html|txt|xml)$/.test(file))
  for (const file of files) {
    const text = await readFile(path.join(dist, file), "utf8")
    assert.doesNotMatch(text, /Wellpark|FK4 1TP|streetAddress|postalCode/i, file)
  }
})
