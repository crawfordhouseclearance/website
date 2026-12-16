import type { CouncilUplift } from "../components/TownPrices"

/**
 * Official council bulky-uplift pages, checked on 16 December 2026. Falkirk,
 * North Lanarkshire, East Dunbartonshire, West Lothian and mygov.scot returned
 * HTTP 200; Stirling and Clackmannanshire block automated requests, so their
 * URLs come from the councils' own indexed pages. Recheck if a link breaks.
 */
export const councils = {
  falkirk: {
    name: "Falkirk Council",
    href: "https://www.falkirk.gov.uk/household-waste-and-recycling/bulky-household-waste-collections",
  },
  westLothian: {
    name: "West Lothian Council",
    href: "https://www.westlothian.gov.uk/bulky-uplift",
  },
  stirling: {
    name: "Stirling Council",
    href: "https://www.stirling.gov.uk/bins-and-recycling/special-uplifts",
  },
  clackmannanshire: {
    name: "Clackmannanshire Council",
    href: "https://www.clacks.gov.uk/bulkyuplift",
  },
  northLanarkshire: {
    name: "North Lanarkshire Council",
    href: "https://www.northlanarkshire.gov.uk/bins-and-recycling/request-special-uplift",
  },
  eastDunbartonshire: {
    name: "East Dunbartonshire Council",
    href: "https://www.eastdunbarton.gov.uk/services/a-z-of-services/bins-waste-and-recycling/special-uplift",
  },
} as const satisfies Record<string, CouncilUplift>

/** Scottish Government finder that links to every council's bulky-uplift service. */
export const MYGOV_BULKY_UPLIFT_URL = "https://www.mygov.scot/bulky-uplift"
