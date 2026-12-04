import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Instrument_Serif } from "next/font/google";
import { MotionGate } from "@/components/motion/MotionGate";
import { siteDescription } from "@/lib/og";
import "./globals.css";

const serif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  // The serif first appears below the hero. Do not let its two files compete
  // with the phone LCP image and the above-fold display/body faces.
  preload: false,
  variable: "--font-instrument-serif",
});
const sans = Geist({ subsets: ["latin"], variable: "--font-geist" });
// Headlines use the 75-width setting; optical size is never set. Omitting that
// unused axis materially reduces the preloaded variable font.
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["wdth"], variable: "--font-bricolage" });

/* Link previews need absolute image URLs. Vercel names the deployment at
   build time: production uses the project domain, a preview uses its own URL
   so its cards can be checked before release. Anything else (local builds)
   falls back to the production domain. */
const host =
  process.env.VERCEL_ENV === "preview" ? process.env.VERCEL_URL : process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(`https://${host ?? "frontier-football.vercel.app"}`),
  title: { default: "Frontier Football", template: "%s - Frontier Football" },
  description: siteDescription,
  icons: { icon: "/favicon.png" },
  openGraph: {
    type: "website",
    title: "Frontier Football",
    description: siteDescription,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#171717" };

// Compares a word set in the display stack with the same word in the fallback stack.
// Different widths mean Akira is the face in use.
const akiraCheck = `(function(){var d=document;function t(){var a=d.createElement("span"),b=d.createElement("span"),s="position:absolute;visibility:hidden;white-space:nowrap;font-size:100px;font-family:";a.textContent=b.textContent="MMMM";a.style.cssText=s+'"Akira Expanded","Inter Brand",sans-serif';b.style.cssText=s+'"Inter Brand",sans-serif';d.body.append(a,b);d.documentElement.classList.toggle("font-akira",a.offsetWidth!==b.offsetWidth);a.remove();b.remove()}t();d.fonts&&d.fonts.addEventListener("loadingdone",t)})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${serif.variable} ${sans.variable} ${bricolage.variable}`}>
      <head>
        <link rel="preload" href="/fonts/akira-expanded-demo.otf" as="font" type="font/otf" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/inter-vf.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        {/* First tab stop on every page: jumps past the nav (Web Interface
            Guidelines, T5 2026-09-22). Hidden until focused. */}
        <a
          href="#content"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3 focus-visible:z-70 focus-visible:bg-yellow focus-visible:px-4 focus-visible:py-3 focus-visible:font-display focus-visible:font-bold focus-visible:text-ink focus-visible:uppercase"
        >
          Skip to content
        </a>
        {/* Marks <html> with .font-akira only while Akira actually renders, so the tight
            display word-spacing never applies to the fallback face (globals.css). */}
        <script dangerouslySetInnerHTML={{ __html: akiraCheck }} />
        {children}
        <MotionGate />
      </body>
    </html>
  );
}
