// Single source of truth for advertiser identity, project attribution, facts,
// prices and legal notices. These strings appear in the header bar, footer,
// legal pages and JSON-LD, so they must never drift apart. Edit here, not in
// the components.

// ---------------------------------------------------------------------------
// VERIFY BEFORE GOING LIVE
// Every item below must be confirmed with Ryan / Chloe before launch.
//
// ⚠ 1. Developer legal entity + company number for the "Project governance"
//       footer. One listing names Highpark Development Sdn Bhd. Unconfirmed.
// ⚠ 2. Permission to use the "Haus on 15" project name, and whether
//       Nexsgen Realty is an appointed agency for Gamuda Land. The
//       independence notice must stay prominent either way.
// ⚠ 3. Pricing. Public sources conflict: "from RM736,800" (list) vs about
//       RM688,320 net after a 10% rebate. Prices render only from
//       `pricing` below, always with the "Updated" stamp and the
//       "indicative, subject to developer confirmation" note.
// ⚠ 4. Unit type names, sizes, bedrooms, bathrooms. Only the overall
//       690 to 980 sq ft range is known. `unitTypes` holds placeholders.
// ⚠ 5. Which block is serviced residence vs purpose-built student
//       accommodation (PBSA). Block A open for sale, Block B sold out.
// ⚠ 6. Completion date, maintenance fee, bumi quota, carparks per unit,
//       land title type. Left as null: components show "To be confirmed".
// ⚠ 7. Sales gallery address and opening hours, and how viewings are booked.
// ⚠ 8. Final domain (replace {{DOMAIN}}) and GA4 measurement ID.
// ⚠ 9. Distances and walk/drive times to nearby places (`places`). Only the
//       ~500 m to SS15 LRT is publicly stated; the rest are null.
// ⚠ 10. Rival facts for the comparison page (`rival`). All null.
// ---------------------------------------------------------------------------

export const project = {
  name: "Haus on 15",
  // How the developer brands it on its own material.
  officialName: "Haus on 15, SS15 Subang Jaya",
  wordmarkTop: "HAUS ON 15",
  wordmarkBottom: "SS15 SUBANG JAYA",
  tagline: "Freehold serviced residence · SS15, Subang Jaya",
};

export const developer = {
  // ⚠ 1. Joint developers as publicly reported.
  name: "Gamuda Land with Taylor's Assets",
  // ⚠ 1. Legal entity and company number: unconfirmed (Highpark Development Sdn Bhd?).
  legalEntity: "",
  companyNo: "",
};

// Reused exactly from the reference project (pjprelaunchprivatelift.com.my).
export const agency = {
  name: "Nexsgen Realty Sdn Bhd",
  licence: "E (1) 1914",
  // Optional — leave "" to hide. Add the SSM company number when confirmed.
  companyNo: "",
  address:
    "1-1, PJ 21 Commercial Centre, Jalan SS3/39, 47300 Petaling Jaya, Selangor, Malaysia",
};

// Reused exactly from the reference project (pjprelaunchprivatelift.com.my).
export const agent = {
  name: "Chloe Tan",
  firstName: "Chloe",
  initials: "CT",
  ren: "REN 65782",
  role: "Registered Real Estate Negotiator",
  phoneDisplay: "+60 13-402 2862",
  phoneHref: "+60134022862",
  whatsapp: "60169054333",
  email: "jiaweii927@gmail.com",
};

export const site = {
  // ⚠ 8. Replace with the final domain, e.g. "hauson15.com.my".
  domain: "{{DOMAIN}}",
  get url() {
    return `https://www.${this.domain}`;
  },
  // GA4 Measurement ID ("G-XXXXXXXXXX"). Leave "" to load no Google tag at all.
  // ⚠ 8. Awaiting decision: new data stream on the existing property, or a new ID.
  ga4Id: "",
};

/** Month-year stamp shown as "Updated: …" on /, /price/, /floor-plans/, /faq/. */
export const updated = "December 2026";

// ---------------------------------------------------------------------------
// Project facts (publicly reported; see VERIFY block for open items)
// ---------------------------------------------------------------------------
export const facts = {
  address: {
    street: "Former Taylor's College campus, SS15",
    locality: "Subang Jaya",
    postcode: "47500",
    region: "Selangor",
    country: "MY",
  },
  tenure: "Freehold",
  landAcres: 2.88,
  gdv: "approx. RM540 million",
  towers: 2,
  storeys: "up to 31",
  units: 614,
  sizeMinSqft: 690,
  sizeMaxSqft: 980,
  components:
    "Serviced residences, purpose-built student accommodation (managed by Taylor's Hostel Management) and a small retail podium",
  lrtDistance: "about 500 m",
  lrtStation: "SS15 LRT station",
  timeline: {
    officialLaunch: "31 October 2026",
    groundbreaking: "July 2026",
    status: "Block A open for sale · Block B sold out",
  },
  // ⚠ 6. null = unconfirmed; render as "To be confirmed".
  completion: null as string | null,
  maintenanceFee: null as string | null,
  bumiQuota: null as string | null,
  carparksPerUnit: null as string | null,
  titleType: null as string | null,
};

// ---------------------------------------------------------------------------
// Pricing (⚠ 3). Shown only as "from RM___" with the updated stamp.
// ---------------------------------------------------------------------------
export const pricing = {
  updated,
  note: "Indicative, subject to developer confirmation.",
  // Headline "from" price. null hides the figure and shows "Price on request".
  fromPrice: null as number | null,
  // Rebate wording shown on /price/ once confirmed, e.g. "10% early-bird rebate".
  rebateNote: null as string | null,
};

// ---------------------------------------------------------------------------
// Unit types (⚠ 4). Placeholders until the developer's plans are confirmed.
// `image` points at the official floor plan Ryan will supply.
// ---------------------------------------------------------------------------
export type UnitType = {
  id: string;
  name: string;
  sizeSqft: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  fromPrice: number | null;
  image: string;
};

export const unitTypes: UnitType[] = [
  {
    id: "type-a",
    name: "Type A",
    sizeSqft: null,
    bedrooms: null,
    bathrooms: null,
    fromPrice: null,
    image: "/assets/floorplan-type-a.jpg",
  },
  {
    id: "type-b",
    name: "Type B",
    sizeSqft: null,
    bedrooms: null,
    bathrooms: null,
    fromPrice: null,
    image: "/assets/floorplan-type-b.jpg",
  },
  {
    id: "type-c",
    name: "Type C",
    sizeSqft: null,
    bedrooms: null,
    bathrooms: null,
    fromPrice: null,
    image: "/assets/floorplan-type-c.jpg",
  },
];

// ---------------------------------------------------------------------------
// Nearby places (⚠ 9). Only the LRT distance is publicly stated. Every other
// distance / time is null until measured on Google Maps from the site, and
// renders as "TBC". Never fill these in from memory.
// ---------------------------------------------------------------------------
export type Place = {
  name: string;
  group: "Transit" | "Universities" | "Shopping" | "Healthcare" | "Schools" | "Roads";
  distance: string | null; // e.g. "about 500 m"
  walk: string | null; // e.g. "6 to 7 min"
  drive: string | null; // e.g. "5 min"
};

export const places: Place[] = [
  { name: "SS15 LRT station (Kelana Jaya Line)", group: "Transit", distance: "about 500 m", walk: "about 6 to 7 min", drive: null },
  { name: "Taylor's University", group: "Universities", distance: null, walk: null, drive: null },
  { name: "INTI International College Subang", group: "Universities", distance: null, walk: null, drive: null },
  { name: "SEGi College Subang Jaya", group: "Universities", distance: null, walk: null, drive: null },
  { name: "Sunway University", group: "Universities", distance: null, walk: null, drive: null },
  { name: "Monash University Malaysia", group: "Universities", distance: null, walk: null, drive: null },
  { name: "SS15 Courtyard", group: "Shopping", distance: null, walk: null, drive: null },
  { name: "Subang Parade", group: "Shopping", distance: null, walk: null, drive: null },
  { name: "Empire Shopping Gallery Subang", group: "Shopping", distance: null, walk: null, drive: null },
  { name: "Sunway Pyramid", group: "Shopping", distance: null, walk: null, drive: null },
  { name: "Subang Jaya Medical Centre", group: "Healthcare", distance: null, walk: null, drive: null },
  { name: "Sunway Medical Centre", group: "Healthcare", distance: null, walk: null, drive: null },
  { name: "Federal Highway", group: "Roads", distance: null, walk: null, drive: null },
  { name: "LDP (Damansara-Puchong Expressway)", group: "Roads", distance: null, walk: null, drive: null },
];

// ---------------------------------------------------------------------------
// Rival project for /haus-on-15-vs-the-grand-subang/ (⚠ 10). All values
// null until verified from public listings; nothing about the rival is
// stated as fact until then.
// ---------------------------------------------------------------------------
export const rival = {
  name: "The Grand Subang Jaya SS15",
  developer: null as string | null,
  tenure: null as string | null,
  units: null as string | null,
  sizes: null as string | null,
  fromPrice: null as string | null,
  lrtDistance: null as string | null,
  completion: null as string | null,
  status: null as string | null,
};

// ---------------------------------------------------------------------------
// Sales gallery (⚠ 7).
// ---------------------------------------------------------------------------
export const gallery = {
  name: null as string | null,
  address: null as string | null,
  hours: null as string | null,
};

// ---------------------------------------------------------------------------
// Notices
// ---------------------------------------------------------------------------

/** One-line attribution used in the header bar. */
export const identityLine = `Independent marketing site by ${agent.name} (${agent.ren}) · ${agency.name}, BOVAEP ${agency.licence}`;

/** The "we are not the developer" notice, reused verbatim on every page. */
export const independenceNotice = `This is an independent marketing website operated by ${agent.name} (${agent.ren}), a registered Real Estate Negotiator with ${agency.name} (Registered Estate Agency, BOVAEP ${agency.licence}). It is NOT the official website of the developer, ${developer.name}, and is not operated by or on behalf of the developer.`;

export const permitNotice = `Advertising permit and developer's licence details are issued to the developer and are available for inspection on request.`;

export const materialsNotice = `All renders, layouts, dimensions, facilities, prices and proximities shown are indicative and for reference only, and are subject to change without notice. Building renders, the site plan and the location map are the developer's artist's impressions and marketing material. Lifestyle and neighbourhood images are AI-generated illustrations and do not depict the development. Nothing on this website forms part of an offer or contract. Any purchase is governed solely by the executed Sale and Purchase Agreement (SPA) confirmed by the developer.`;

/** Public BOVAEP / LPEPH register, so visitors can verify the REN and licence. */
export const registerUrl = "https://lpeph.gov.my/search-listing";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Pre-filled WhatsApp deep link. */
export const waLink = (message: string) =>
  `https://wa.me/${agent.whatsapp}?text=${encodeURIComponent(message)}`;

/** "Hi Chloe, …" message builder so the agent's name lives in one place. */
export const waMsg = (body: string) => `Hi ${agent.firstName}, ${body}`;

/** RM formatting; null-safe for unconfirmed prices. */
export const rm = (n: number | null) =>
  n == null ? null : `RM${n.toLocaleString("en-MY")}`;

/** Display helper for unconfirmed facts. */
export const tbc = (v: string | number | null | undefined, suffix = "") =>
  v == null || v === "" ? "To be confirmed" : `${v}${suffix}`;

/** Absolute URL for a site path. */
export const abs = (path: string) => `${site.url}${path}`;
