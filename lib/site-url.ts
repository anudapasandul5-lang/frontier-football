/* The site's own address. Vercel names the deployment at build time: production
   uses the project domain, a preview uses its own URL so its cards can be
   checked before release. Anything else (local builds) falls back to the
   production domain. */
const host =
  process.env.VERCEL_ENV === "preview" ? process.env.VERCEL_URL : process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = `https://${host ?? "frontier-football.vercel.app"}`;
