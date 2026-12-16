/**
 * Typical prices approved by Gary on 15 December 2026. Every job is still
 * quoted individually. Change these only with Gary's approval: they appear on
 * the home page, the prices page, service pages and every town page.
 */
export const typicalPrices = [
  { job: "Single room, loft or garage", price: "from £150" },
  { job: "1-bedroom flat", price: "£300 to £600" },
  { job: "2-bedroom property", price: "£450 to £900" },
  { job: "3-bedroom house", price: "£700 to £1,400" },
  { job: "4 bedrooms or more", price: "from £1,200" },
] as const

export const PRICES_PATH = "/house-clearance-prices"
