import type { APIRoute } from "astro";
import { site } from "../config/site";

export const prerender = true;

// Auto-discover every page under src/pages (.astro / .md / .mdx / .html).
// New pages get picked up automatically on the next build — no manual edits.
const pageModules = import.meta.glob("./**/*.{astro,md,mdx,html}");

const discoveredPaths = Object.keys(pageModules)
  .map((file) =>
    file
      .replace(/^\.\//, "")
      .replace(/\.(astro|md|mdx|html)$/, "")
      .replace(/\/index$/, ""),
  )
  // drop the homepage ("index"), dynamic routes ([param]), private files (_name) and 404
  .filter(
    (p) =>
      p !== "index" &&
      p !== "404" &&
      !p.startsWith("style-") && // design studies, noindex
      !p.includes("[") &&
      !p.split("/").some((seg) => seg.startsWith("_")),
  )
  .map((p) => `/${p}/`);

// Homepage first, then the rest alphabetically.
const paths = ["/", ...discoveredPaths.sort()];

// Money pages change with prices and availability; legal pages rarely do.
const legal = new Set(["/about/", "/terms/", "/privacy/"]);
const fresh = new Set(["/", "/price/", "/floor-plans/", "/faq/"]);

const lastmod = new Date().toISOString().split("T")[0];

export const GET: APIRoute = () => {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map(
    (path) => `  <url>
    <loc>${site.url}${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${fresh.has(path) ? "weekly" : legal.has(path) ? "yearly" : "monthly"}</changefreq>
    <priority>${path === "/" ? "1.0" : legal.has(path) ? "0.3" : "0.8"}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
