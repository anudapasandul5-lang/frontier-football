import type { MetadataRoute } from "next";
import raw from "@/content.js";
import { albumIds } from "@/lib/album-data";
import { siteUrl } from "@/lib/site-url";

export const dynamic = "force-static";

// Public pages only: the draft pages (/lab and friends) stay out, see vercel.json.
const PAGES = ["/", "/who-we-are", "/who-we-are/4x4-series", "/events", "/gallery", "/community", "/collaborate", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...albumIds(raw).map((id) => `/albums/${id}`)].map((path) => ({ url: `${siteUrl}${path}` }));
}
