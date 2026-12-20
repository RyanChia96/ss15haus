// Page registry: nav labels, footer links and breadcrumb names in one place.
// The site is a single landing page plus the legal pages; nav links point at
// sections of the landing page.
export const pages = {
  home: { path: "/", label: "Home" },
  about: { path: "/about/", label: "About this site" },
  terms: { path: "/terms/", label: "Terms of Use" },
  privacy: { path: "/privacy/", label: "Privacy Policy" },
} as const;

/** Landing-page sections, used by the header and the footer "Explore" column. */
export const primaryNav = [
  { path: "/#floor-plans", label: "Floor plans" },
  { path: "/#facilities", label: "Facilities" },
  { path: "/#location", label: "Location" },
  { path: "/#faq", label: "FAQ" },
  { path: "/#enquire", label: "Contact" },
];

export const exploreNav = primaryNav;
