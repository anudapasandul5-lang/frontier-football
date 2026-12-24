import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import raw from "@/content.js";
import { parseContent } from "@/lib/content-data";
import { Scrapbook, SeriesSeasons } from "./Scrapbook";

describe("Who We Are scrapbook", () => {
  it("connects four events in the approved order and keeps existing album routes", () => {
    const html = renderToStaticMarkup(<Scrapbook data={parseContent(raw)} />);
    const names = ["Ground 0", "4 x 4 Series", "Watch Parties", "Division 0"];
    const captions = [...html.matchAll(/<strong[^>]*>([^<]+)/g)].map((match) => match[1]);
    expect(captions).toEqual(names);
    expect(html).toContain('href="/who-we-are/4x4-series"');
    expect(html).toContain('href="/albums/frontier-futsal"');
    expect(html).toContain('href="/albums/division-0"');
    expect(html).toContain('href="/gallery#watch-parties"');
    // No printed photo labels (Anuda, 2026-12-24); the credit is in the alt text.
    expect(html).not.toContain("Photo: ");
    expect(html).toContain("photograph by Milinda Deshan for ThePapare");
  });

  it("sets every tile title at one size", () => {
    const html = renderToStaticMarkup(<Scrapbook data={parseContent(raw)} />);
    const sizes = [...html.matchAll(/<strong class="([^"]*)"/g)].map((match) => match[1].match(/(?:\S+:)?text-\[[^\]]+\]/g)?.join(" "));
    expect(sizes).toHaveLength(4);
    expect(sizes[0]).toBeDefined();
    expect(new Set(sizes).size).toBe(1);
  });

  // Owner, 2026-12-22: no facts line under a tile name.
  it("prints no season count or venue on the tiles", () => {
    const html = renderToStaticMarkup(<Scrapbook data={parseContent(raw)} />);
    expect(html).not.toMatch(/\d+ seasons|Athlete 360/);
  });

  it("does not render invented photos or dead links for missing event data", () => {
    const html = renderToStaticMarkup(<Scrapbook data={parseContent({})} />);
    expect(html).not.toContain("<img");
    expect(html).not.toContain("TODO");
    expect(html).not.toContain('href="/albums/');
  });
});

describe("4 x 4 Series archive", () => {
  it("orders seasons chronologically without changing the facts file order", () => {
    const data = parseContent(raw);
    const before = data.seasons.map((season) => season.season);
    const html = renderToStaticMarkup(<SeriesSeasons seasons={data.seasons} />);
    const links = [...html.matchAll(/href="\/albums\/szn-(\d)"/g)].map((match) => Number(match[1]));
    expect(links).toEqual([1, 2, 3, 4, 5, 6]);
    expect(data.seasons.map((season) => season.season)).toEqual(before);
  });

  // Owner, 2026-12-22: no venue name under any season or competition.
  it("shows no venue name from the facts file", () => {
    const data = parseContent(raw);
    expect([...data.seasons, ...data.competitions].map((event) => event.venue).filter(Boolean)).toEqual([]);
    expect(renderToStaticMarkup(<SeriesSeasons seasons={data.seasons} />)).not.toContain("Athlete 360");
  });

  it("shows confirmed facts and hides unknown champions, dates and photos", () => {
    const data = parseContent({ seasons: [
      { season: 1, champion: "TODO: verify", date: "TODO", photo: "TODO", venue: "Athlete 360" },
      { season: 2, champion: "Confirmed FC", date: "7 October 2026", albumId: "szn-2" },
    ] });
    const html = renderToStaticMarkup(<SeriesSeasons seasons={data.seasons} />);
    expect(html).toContain("Athlete 360");
    expect(html).toContain("Confirmed FC");
    expect(html).toContain("7 October 2026");
    expect(html).not.toMatch(/TODO|Not recorded yet|<img|href="null"/);
    expect(html.match(/Champion/g)).toHaveLength(1);
  });
});
