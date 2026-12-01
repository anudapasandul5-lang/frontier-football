/* The one route list: header links, the phone list and NextPage's order all read it.
   A plain module so both server and client components can import it. */
export const pages = [
  { href: "/", label: "Home" },
  { href: "/who-we-are", label: "Who We Are" },
  { href: "/events", label: "Tournaments" }, // renamed from "Events", URL kept (owner, 2026-12-02)
  { href: "/gallery", label: "Gallery" },
  { href: "/community", label: "Community" },
  { href: "/collaborate", label: "Collaborate" },
  { href: "/contact", label: "Contact" },
];
