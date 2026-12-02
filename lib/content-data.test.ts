import { describe, it, expect } from "vitest";
import {
  championRows,
  resultRows,
  contactRoutes,
  reach,
  stats,
  sessions,
  upcomingEvents,
  journey,
  outboundLinks,
  parseContent,
  partners,
  people,
  whatsappHref,
} from "./content-data";

describe("parseContent", () => {
  it("keeps every field of a fully recorded season", () => {
    // The shape the owner's data lands in. Nothing is dropped on the way through.
    const { seasons } = parseContent({
      seasons: [
        {
          season: 4,
          champion: "Panthera FC",
          runnerUp: "Some FC",
          goldenBoot: "A Player",
          goldenGlove: "A Keeper",
          note: "A note",
          photo: "/champions/szn-4.webp",
          photoAlt: "A description",
        },
      ],
    });

    expect(seasons[0]).toEqual({
      season: 4,
      champion: "Panthera FC",
      runnerUp: "Some FC",
      goldenBoot: "A Player",
      goldenGlove: "A Keeper",
      note: "A note",
      photo: "/champions/szn-4.webp",
      widePhoto: null,
      photoAlt: "A description",
      photoCredit: null,
      date: null,
      venue: null,
      driveFolder: null,
      albumId: null,
    });
  });

  it("renders a season with no photo as absent, not as a broken image", () => {
    // A src of "" or "TODO" would make the browser request the page itself or a
    // missing file and draw a broken-image icon inside the card.
    const { seasons } = parseContent({
      seasons: [{ season: 5, champion: "TODO", photo: "TODO" }],
    });

    expect(seasons[0].photo).toBeNull();
    expect(seasons[0].photoAlt).toBeNull();
  });

  it("renders a TODO champion as absent, keeping the season", () => {
    // Remove the TODO guard and this fails by putting the literal string "TODO"
    // on screen as a champion's name.
    const { seasons } = parseContent({
      seasons: [{ season: 5, champion: "TODO" }],
    });

    expect(seasons).toHaveLength(1);
    expect(seasons[0].season).toBe(5);
    expect(seasons[0].champion).toBeNull();
  });

  it("treats a TODO the owner has written a note onto as absent", () => {
    const { seasons } = parseContent({
      seasons: [{ season: 5, champion: "TODO: ask at the next session" }],
    });

    expect(seasons[0].champion).toBeNull();
  });

  it("survives a season with fields left out entirely", () => {
    const { seasons } = parseContent({ seasons: [{ season: 3, champion: "Ramadan FC" }] });

    expect(seasons[0].goldenBoot).toBeNull();
    expect(seasons[0].goldenGlove).toBeNull();
    expect(seasons[0].runnerUp).toBeNull();
  });

  it("survives content with no seasons at all", () => {
    expect(parseContent({ seasons: [] }).seasons).toEqual([]);
  });

  it("survives content with no competitions at all", () => {
    expect(parseContent({ seasons: [] }).competitions).toEqual([]);
  });

  it("reads a competition, keeping its note and dropping its TODOs", () => {
    const { competitions } = parseContent({
      seasons: [],
      competitions: [
        {
          name: "Turf Wars",
          note: "Aug 2025",
          champion: "TODO",
          runnerUp: "TODO",
          photo: "/champions/turf-wars.webp",
        },
      ],
    });

    expect(competitions[0]).toEqual({
      name: "Turf Wars",
      note: "Aug 2025",
      champion: null,
      runnerUp: null,
      photo: "/champions/turf-wars.webp",
      widePhoto: null,
      photoAlt: null,
      photoCredit: null,
      date: null,
      venue: null,
      driveFolder: null,
      albumId: null,
      beforeSeries: false,
    });
  });

  // A competition that ran before the 4x4 Series leads the gallery tabs and
  // the About timeline. Only a literal true counts, so a stray "TODO" never
  // reorders either.
  it("reads beforeSeries as a strict yes", () => {
    const { competitions } = parseContent({
      competitions: [
        { name: "Frontier Futsal Tournament", beforeSeries: true },
        { name: "Turf Wars", beforeSeries: "TODO" },
        { name: "Division 0" },
      ],
    });
    expect(competitions.map((c) => c.beforeSeries)).toEqual([true, false, false]);
  });

  it("reads more than one competition, in the order written", () => {
    // Turf Wars and Division 0 are both non-season competitions. The second one
    // is why this is a list and not two special-cased keys.
    const { competitions } = parseContent({
      seasons: [],
      competitions: [{ name: "Turf Wars" }, { name: "Division 0" }],
    });

    expect(competitions.map((c) => c.name)).toEqual(["Turf Wars", "Division 0"]);
  });

  it("drops a competition with no name, because a card needs a title", () => {
    const { competitions } = parseContent({
      seasons: [],
      competitions: [{ name: "TODO", champion: "Someone" }, { name: "Division 0" }],
    });

    expect(competitions.map((c) => c.name)).toEqual(["Division 0"]);
  });
});

describe("outboundLinks", () => {
  it("keeps a link whose url is recorded", () => {
    const links = outboundLinks(
      parseContent({ links: [{ name: "Instagram", url: "https://example.test/ig" }] }),
    );

    expect(links).toEqual([
      { name: "Instagram", handle: null, url: "https://example.test/ig", placeholder: false },
    ]);
  });

  it("drops a link with no url rather than rendering it disabled", () => {
    // A greyed-out control that can never be pressed is worse than an absent
    // one: it tells a visitor Frontier has a TikTok and then refuses to open it.
    const links = outboundLinks(
      parseContent({
        links: [
          { name: "Instagram", url: "https://example.test/ig" },
          { name: "TikTok", url: "TODO" },
          { name: "WhatsApp", url: "TODO: nobody has sent the invite link" },
        ],
      }),
    );

    expect(links.map((link) => link.name)).toEqual(["Instagram"]);
  });

  it("drops a link with no name, since a link with nothing to read is not a link", () => {
    const links = outboundLinks(
      parseContent({ links: [{ name: "TODO", url: "https://example.test/somewhere" }] }),
    );

    expect(links).toEqual([]);
  });

  it("keeps Instagram first when the others arrive", () => {
    // The hub is ordered by content.js, and BUILD-PROMPT fixes that order as
    // Instagram, TikTok, Sofascore, WhatsApp. Filling the absent three in must
    // not push the follow out of first place.
    const links = outboundLinks(
      parseContent({
        links: [
          { name: "Instagram", url: "https://example.test/ig" },
          { name: "TikTok", url: "https://example.test/tt" },
          { name: "Sofascore", url: "https://example.test/sofa" },
          { name: "WhatsApp", url: "https://example.test/wa" },
        ],
      }),
    );

    expect(links.map((link) => link.name)).toEqual([
      "Instagram",
      "TikTok",
      "Sofascore",
      "WhatsApp",
    ]);
  });

  it("promotes whatever is first when Instagram itself is unrecorded", () => {
    // The slab is given to the first renderable link, not to Instagram by name.
    // If the handle ever changed and was blanked while it was re-checked, the
    // section stays correct instead of rendering headless.
    const links = outboundLinks(
      parseContent({
        links: [
          { name: "Instagram", url: "TODO" },
          { name: "TikTok", url: "https://example.test/tt" },
        ],
      }),
    );

    expect(links.map((link) => link.name)).toEqual(["TikTok"]);
  });

  it("returns nothing when every url is still TODO", () => {
    const links = outboundLinks(
      parseContent({ links: [{ name: "Instagram", url: "TODO" }, { name: "TikTok", url: "TODO" }] }),
    );

    expect(links).toEqual([]);
  });

  it("survives a content file with no links at all", () => {
    expect(outboundLinks(parseContent({}))).toEqual([]);
  });
});

describe("partners", () => {
  it("keeps a partner whose url is still TODO, as plain text rather than a link", () => {
    // This is the path EVERY partner takes today. A partner with no checked
    // address still belongs on the page; it just does not link anywhere.
    const list = partners(parseContent({ partners: [{ name: "ThePapare", url: "TODO" }] }));

    expect(list).toEqual([{ name: "ThePapare", brand: null, logo: null, url: null }]);
  });

  it("carries a url through once one is pasted in", () => {
    const list = partners(
      parseContent({ partners: [{ name: "@address.lk", url: "https://example.test/address" }] }),
    );

    expect(list[0].url).toBe("https://example.test/address");
  });

  it("carries a logo through once a file lands, without changing anything else", () => {
    const list = partners(
      parseContent({ partners: [{ name: "@absystudios", logo: "/partners/absy.webp" }] }),
    );

    expect(list[0]).toEqual({ name: "@absystudios", brand: null, logo: "/partners/absy.webp", url: null });
  });

  it("drops a partner with no name, since a row's content is its name", () => {
    const list = partners(
      parseContent({ partners: [{ name: "TODO" }, { name: "@zone360.lk" }] }),
    );

    expect(list.map((partner) => partner.name)).toEqual(["@zone360.lk"]);
  });

  it("keeps content.js order rather than sorting the names", () => {
    // Alphabetising would imply a ranking nobody set. The file's order is the
    // order they were recorded in and carries no claim.
    const list = partners(
      parseContent({
        partners: [{ name: "@main.sportsbar" }, { name: "Sofascore" }, { name: "@iodexsrilanka" }],
      }),
    );

    expect(list.map((partner) => partner.name)).toEqual([
      "@main.sportsbar",
      "Sofascore",
      "@iodexsrilanka",
    ]);
  });

  it("returns nothing when the collection is missing or emptied", () => {
    expect(partners(parseContent({}))).toEqual([]);
    expect(partners(parseContent({ partners: [] }))).toEqual([]);
  });
});

describe("outboundLinks handles", () => {
  it("carries the handle the hub prints big", () => {
    const [link] = outboundLinks(
      parseContent({
        links: [
          { name: "Instagram", handle: "@frontierfootballl", url: "https://example.test/ig" },
        ],
      }),
    );

    expect(link.handle).toBe("@frontierfootballl");
  });

  it("leaves the handle absent for a link that has none, rather than inventing one", () => {
    // A WhatsApp invite and a Sofascore page have no handle in them. The hub
    // falls back to the link's name; it never parses one out of the url.
    const [link] = outboundLinks(
      parseContent({ links: [{ name: "WhatsApp", handle: "TODO", url: "https://example.test/wa" }] }),
    );

    expect(link.handle).toBeNull();
  });
});

describe("link placeholder flag", () => {
  it("carries placeholder:true only when content.js opts the link in", () => {
    // The hub uses this to draw a greyed, unclickable tile for a platform whose
    // URL does not exist yet. Every other link is placeholder:false and stays
    // absent until its url is recorded.
    const { links } = parseContent({
      links: [
        { name: "Instagram", url: "https://example.test/ig" },
        { name: "Facebook", url: "TODO", placeholder: true },
        { name: "Sofascore", url: "TODO" },
      ],
    });

    expect(links.map((link) => link.placeholder)).toEqual([false, true, false]);
  });

  it("treats any non-true placeholder value as false", () => {
    const { links } = parseContent({ links: [{ name: "Facebook", url: "TODO", placeholder: "yes" }] });

    expect(links[0].placeholder).toBe(false);
  });
});

describe("journey", () => {
  it("puts the competitions that came before the series first, then the seasons oldest first, then the rest", () => {
    // The About page tells the story forward. content.js lists seasons newest
    // first because that is the order the champions grid wants, so the ordering
    // lives here rather than in the file the owner edits.
    const stops = journey(
      parseContent({
        seasons: [{ season: 3 }, { season: 2 }, { season: 1 }],
        competitions: [
          { name: "Frontier Futsal Tournament", beforeSeries: true },
          { name: "Turf Wars", beforeSeries: true },
          { name: "Division 0" },
        ],
      }),
    );

    expect(stops.map((stop) => stop.name)).toEqual([
      "Frontier Futsal Tournament",
      "Turf Wars",
      "4 x 4 Series SZN 1",
      "4 x 4 Series SZN 2",
      "4 x 4 Series SZN 3",
      "Division 0",
    ]);
  });

  it("survives a season being added, and a whole collection being deleted", () => {
    // HOUSE-RULES section 7: any layout driven by content.js must survive a
    // changing item count. Deleting every list from the file must not throw.
    expect(journey(parseContent({}))).toEqual([]);
    expect(journey(parseContent({ seasons: [{ season: 7 }] })).map((s) => s.name)).toEqual(["4 x 4 Series SZN 7"]);
  });

  it("leaves an unrecorded date and venue absent instead of printing TODO", () => {
    const [stop] = journey(
      parseContent({ seasons: [{ season: 1, date: "TODO: ask the lads", venue: "TODO" }] }),
    );

    expect(stop.date).toBeNull();
    expect(stop.venue).toBeNull();
  });

  it("carries a recorded date, venue and champion straight through", () => {
    const [stop] = journey(
      parseContent({
        competitions: [
          { name: "Turf Wars", date: "Aug 2024", venue: "One Galle Face", champion: "TODO" },
        ],
      }),
    );

    expect(stop).toMatchObject({
      name: "Turf Wars",
      date: "Aug 2024",
      venue: "One Galle Face",
      champion: null,
    });
  });
});

describe("people", () => {
  it("returns nothing while the list is empty, so the section can hide itself", () => {
    // The list ships empty on purpose. Nobody has agreed to be named yet, and
    // an empty section is better than a placeholder for a real person.
    expect(people(parseContent({}))).toEqual([]);
    expect(people(parseContent({ people: [] }))).toEqual([]);
  });

  it("drops a nameless entry, the same rule partners() uses", () => {
    const list = people(
      parseContent({ people: [{ name: "TODO", role: "Founder" }, { name: "A Real Name" }] }),
    );

    expect(list.map((person) => person.name)).toEqual(["A Real Name"]);
  });
});

describe("watchAlongsAfter", () => {
  it("carries the season the watch parties ran alongside", () => {
    // The owner said on 2026-09-03 that the watch parties happened in the
    // middle of SZN 4, 5 and 6, so the branch leaves the timeline there rather
    // than hanging off the end of it.
    expect(parseContent({ watchAlongsAfter: 5 }).watchAlongsAfter).toBe(5);
  });

  it("is absent when unrecorded, so the branch falls back to the end", () => {
    expect(parseContent({}).watchAlongsAfter).toBeNull();
    expect(parseContent({ watchAlongsAfter: "TODO" }).watchAlongsAfter).toBeNull();
    // A season that does not exist is not an anchor either - the renderer has
    // nothing to attach to and must not throw looking for it.
    expect(parseContent({ watchAlongsAfter: 0 }).watchAlongsAfter).toBeNull();
  });
});

describe("whatsappHref", () => {
  it("strips everything that is not a digit out of the number", () => {
    // The owner types a number the way a human writes one. wa.me wants digits
    // only, and a link built with a plus sign or a space in it silently opens a
    // chat with nobody.
    expect(whatsappHref("+94 71 234 5678", null)).toBe("https://wa.me/94712345678");
    expect(whatsappHref("(+94) 71-234-5678", null)).toBe("https://wa.me/94712345678");
  });

  it("appends the pre-filled message, encoded", () => {
    expect(whatsappHref("+94712345678", "Hi Frontier, I'd like to partner.")).toBe(
      "https://wa.me/94712345678?text=Hi%20Frontier%2C%20I'd%20like%20to%20partner.",
    );
  });

  it("omits the text parameter when there is no message", () => {
    // An empty ?text= is not the same as no ?text=: it is a link that says the
    // message was meant to be there and got lost.
    expect(whatsappHref("+94712345678", null)).toBe("https://wa.me/94712345678");
    expect(whatsappHref("+94712345678", "TODO")).toBe("https://wa.me/94712345678");
  });

  it("returns nothing when there is no number to link to", () => {
    expect(whatsappHref("TODO", "Hi")).toBeNull();
    expect(whatsappHref(null, "Hi")).toBeNull();
    // Punctuation with no digits in it is not a phone number.
    expect(whatsappHref("+ - ()", "Hi")).toBeNull();
  });
});

describe("contactRoutes", () => {
  const instagram = { name: "Instagram", handle: "@frontierfootballl", url: "https://example.test/ig" };
  const tiktok = { name: "TikTok", handle: "@frontierfootball", url: "https://example.test/tt" };

  it("gives each audience its own WhatsApp link when the number is recorded", () => {
    // Two buttons, one number, two different pre-filled messages: the owner can
    // tell which audience messaged before they type a word.
    const routes = contactRoutes(
      parseContent({
        contact: {
          whatsapp: "+94 71 234 5678",
          partnerMessage: "Partner please",
          playerMessage: "Player please",
          email: "hi@example.test",
        },
        links: [instagram, tiktok],
      }),
    );

    expect(routes.primary).toEqual({
      kind: "whatsapp",
      audience: "partner",
      href: "https://wa.me/94712345678?text=Partner%20please",
    });
    expect(routes.secondary).toEqual({
      kind: "whatsapp",
      audience: "player",
      href: "https://wa.me/94712345678?text=Player%20please",
    });
    expect(routes.email).toBe("mailto:hi@example.test");
  });

  it("falls back to email as the single action when there is no number", () => {
    // Not two identical mailto buttons labelled differently. One action, because
    // there is only one thing to do.
    const routes = contactRoutes(
      parseContent({
        contact: { whatsapp: "TODO", email: "hi@example.test" },
        links: [instagram],
      }),
    );

    expect(routes.primary).toEqual({ kind: "email", audience: null, href: "mailto:hi@example.test" });
    expect(routes.secondary).toBeNull();
    expect(routes.email).toBe("mailto:hi@example.test");
  });

  it("falls back to the first outbound link when neither is recorded", () => {
    // The state the page ships in until the owner pastes a number in. A DM is a
    // real way to reach Frontier, so the page still works - it does not draw a
    // dead button or a placeholder number.
    const routes = contactRoutes(
      parseContent({ contact: {}, links: [instagram, tiktok] }),
    );

    expect(routes.primary).toEqual({
      kind: "link",
      audience: null,
      href: "https://example.test/ig",
      name: "Instagram",
    });
    expect(routes.secondary).toBeNull();
    expect(routes.email).toBeNull();
  });

  it("does not print the same destination twice", () => {
    // Whatever became the primary action is dropped from the channels row
    // beneath it. Instagram as the headline button and Instagram again in the
    // row under it reads like a bug.
    const routes = contactRoutes(parseContent({ contact: {}, links: [instagram, tiktok] }));

    expect(routes.channels.map((link) => link.name)).toEqual(["TikTok"]);
  });

  it("keeps every channel when the primary action is not one of them", () => {
    const routes = contactRoutes(
      parseContent({ contact: { whatsapp: "+94712345678" }, links: [instagram, tiktok] }),
    );

    expect(routes.channels.map((link) => link.name)).toEqual(["Instagram", "TikTok"]);
  });

  it("has no action at all when nothing anywhere is recorded", () => {
    // Degenerate, and it must not throw: the owner can blank every field in
    // content.js. The renderer leaves the slab off rather than drawing an empty
    // one. HOUSE-RULES section 7 - the layout survives a changing item count.
    const routes = contactRoutes(parseContent({}));

    expect(routes.primary).toBeNull();
    expect(routes.secondary).toBeNull();
    expect(routes.email).toBeNull();
    expect(routes.channels).toEqual([]);
  });

  it("falls through to email when the number has no digits in it", () => {
    // "TBA", "ask on Instagram", anything the owner types that is not "TODO"
    // and not a number. Branching on the raw field instead of the built link
    // ships two buttons reading href="null" and skips the email entirely.
    const routes = contactRoutes(
      parseContent({ contact: { whatsapp: "TBA", email: "hi@example.test" }, links: [instagram] }),
    );

    expect(routes.primary).toEqual({ kind: "email", audience: null, href: "mailto:hi@example.test" });
    expect(routes.secondary).toBeNull();
  });

  it("does not draw two buttons that go to the same place", () => {
    // Both messages unrecorded is the state content.js ships in. Without a
    // distinct pre-filled message the two hrefs are identical, and two labels
    // over one link is a lie about what pressing them does.
    const routes = contactRoutes(
      parseContent({ contact: { whatsapp: "+94712345678" }, links: [instagram] }),
    );

    expect(routes.primary.href).toBe("https://wa.me/94712345678");
    expect(routes.secondary).toBeNull();
  });

  it("keeps both buttons when only one message is recorded", () => {
    // Still two different links, so still two honest buttons.
    const routes = contactRoutes(
      parseContent({
        contact: { whatsapp: "+94712345678", partnerMessage: "Partner please" },
      }),
    );

    expect(routes.primary.href).toBe("https://wa.me/94712345678?text=Partner%20please");
    expect(routes.secondary.href).toBe("https://wa.me/94712345678");
  });

  it("leaves a TODO message out of an otherwise good WhatsApp link", () => {
    const routes = contactRoutes(
      parseContent({ contact: { whatsapp: "+94712345678", partnerMessage: "TODO" } }),
    );

    expect(routes.primary.href).toBe("https://wa.me/94712345678");
  });
});

describe("collaborate.offer", () => {
  it("drops the unrecorded ones and keeps the owner's own words", () => {
    // Every claim on the collaborate page about what a partner gets is the
    // owner's, typed into content.js. Nothing here is phrased by the code, and a
    // half finished line is absent rather than printed. HOUSE-RULES section 9.
    const { collaborate } = parseContent({
      collaborate: {
        offer: [
          { title: "Enhanced visibility", body: "Reach a focused audience." },
          { title: "TODO: ask", body: "Something." },
          { title: "", body: "Orphaned body." },
        ],
      },
    });

    expect(collaborate.offer).toEqual([
      { title: "Enhanced visibility", body: "Reach a focused audience.", photo: null, alt: null },
    ]);
  });

  it("prints a title on its own when the body is not recorded yet", () => {
    // Same rule the sessions follow: an unrecorded half is one line shorter,
    // never an empty line. Only the title identifies the row.
    const { collaborate } = parseContent({
      collaborate: { offer: [{ title: "Product distribution", body: "TODO" }] },
    });

    expect(collaborate.offer).toEqual([
      { title: "Product distribution", body: null, photo: null, alt: null },
    ]);
  });

  it("still accepts a plain string, which is what the list used to be", () => {
    // The owner hand-edits content.js and every row was a bare string until
    // 2026-09-10. Reverting one to a string must not throw.
    const { collaborate } = parseContent({
      collaborate: { offer: ["Named on tournament posters", "TODO: ask", ""] },
    });

    expect(collaborate.offer).toEqual([
      { title: "Named on tournament posters", body: null, photo: null, alt: null },
    ]);
  });

  it("survives the list being deleted entirely", () => {
    expect(parseContent({}).collaborate.offer).toEqual([]);
    expect(parseContent({ collaborate: {} }).collaborate.offer).toEqual([]);
  });
});

describe("reach", () => {
  it("keeps a row only when it has both a figure and a label", () => {
    // A figure with no label is a number nobody can read; a label with no figure
    // is a promise of one. Either half missing and the row is left out rather
    // than drawn with a gap in it.
    const rows = reach(
      parseContent({
        collaborate: {
          reach: [
            { figure: "4.2K", label: "Instagram followers", asOf: "Sep 2026" },
            { figure: "TODO", label: "Average views per reel" },
            { figure: "300", label: "TODO" },
          ],
        },
      }),
    );

    expect(rows).toEqual([
      { figure: "4.2K", label: "Instagram followers", asOf: "Sep 2026" },
    ]);
  });

  it("keeps a row whose date is unrecorded", () => {
    // asOf is the optional third line, not a third requirement.
    const [row] = reach(
      parseContent({ collaborate: { reach: [{ figure: "4.2K", label: "Followers" }] } }),
    );

    expect(row.asOf).toBeNull();
  });

  it("survives content.js having no collaborate block at all", () => {
    expect(reach(parseContent({}))).toEqual([]);
  });
});

describe("sessions", () => {
  it("drops a night that is nothing but a day name", () => {
    // "Thursday" with every other field still TODO tells a player nothing they
    // did not already know, and a card carrying one word reads as a page that
    // failed to load rather than as a night that is on.
    const kept = sessions(
      parseContent({
        sessions: [
          { day: "Thursday", time: "8pm", venue: "TODO" },
          { day: "Sunday", name: "TODO", time: "TODO", venue: "TODO" },
        ],
      }),
    );

    expect(kept).toHaveLength(1);
    expect(kept[0].day).toBe("Thursday");
  });

  it("keeps a night carrying any single detail", () => {
    // Time, venue, format, price, name or note - one is enough.
    for (const field of ["name", "time", "venue", "format", "price", "note"]) {
      const kept = sessions(
        parseContent({ sessions: [{ day: "Sunday", [field]: "Something" }] }),
      );
      expect(kept, field).toHaveLength(1);
    }
  });

  it("drops a night with no day, however much else it carries", () => {
    // The day is what names the card. Without it there is no heading to draw.
    expect(
      sessions(
        parseContent({ sessions: [{ day: "TODO", time: "8pm", venue: "Athlete 360" }] }),
      ),
    ).toEqual([]);
  });

  it("keeps content.js's order rather than a weekday one", () => {
    const kept = sessions(
      parseContent({
        sessions: [
          { day: "Sunday", time: "6pm" },
          { day: "Thursday", time: "8pm" },
        ],
      }),
    );

    expect(kept.map((session) => session.day)).toEqual(["Sunday", "Thursday"]);
  });

  it("survives content.js having no sessions list at all", () => {
    expect(sessions(parseContent({}))).toEqual([]);
  });
});

describe("upcomingEvents", () => {
  it("drops an event with no name", () => {
    // A row's title is its name, the same rule competitions and watch-alongs
    // already follow.
    const kept = upcomingEvents(
      parseContent({
        events: [
          { name: "SZN 7", date: "Sat 20 Sep", venue: "Athlete 360" },
          { name: "TODO", date: "Sat 27 Sep" },
        ],
      }),
    );

    expect(kept.map((event) => event.name)).toEqual(["SZN 7"]);
  });

  it("keeps an event whose url is unrecorded", () => {
    // A row with no link is plain text, not an absent row: the date and the
    // venue are the point, and the post may not exist yet.
    const [event] = upcomingEvents(parseContent({ events: [{ name: "SZN 7", url: "TODO" }] }));

    expect(event.url).toBeNull();
  });

  it("survives content.js having no events list at all", () => {
    expect(upcomingEvents(parseContent({}))).toEqual([]);
  });
});

describe("contactRoutes narrowed to one audience", () => {
  const number = { whatsapp: "+94712345678", partnerMessage: "P", playerMessage: "L" };

  it("gives the collaborate page the partner route and no second button", () => {
    const routes = contactRoutes(parseContent({ contact: number }), { only: "partner" });

    expect(routes.primary.audience).toBe("partner");
    expect(routes.primary.href).toBe("https://wa.me/94712345678?text=P");
    expect(routes.secondary).toBeNull();
  });

  it("gives the contact page the player route as its primary", () => {
    // Without the narrowing the partner route wins this branch, which would put
    // "I want to partner" on the page whose partner half just moved away.
    const routes = contactRoutes(parseContent({ contact: number }), { only: "player" });

    expect(routes.primary.audience).toBe("player");
    expect(routes.primary.href).toBe("https://wa.me/94712345678?text=L");
    expect(routes.secondary).toBeNull();
  });

  it("still falls through to email when there is no number", () => {
    // The narrowing must not turn a missing number into a missing section: the
    // fallback chain is the whole reason contactRoutes exists.
    const routes = contactRoutes(parseContent({ contact: { email: "hi@example.test" } }), {
      only: "partner",
    });

    expect(routes.primary).toEqual({
      kind: "email",
      audience: null,
      href: "mailto:hi@example.test",
    });
  });

  it("is unchanged when no audience is named", () => {
    const routes = contactRoutes(parseContent({ contact: number }));

    expect(routes.primary.audience).toBe("partner");
    expect(routes.secondary.audience).toBe("player");
  });
});

/* The home page's numbers act. Owner-supplied figures (2026-09-18), printed
   verbatim: "3.4M+" is a claim the owner made, so nothing here may round it,
   reformat it or compute a replacement from another list. */
describe("stats", () => {
  it("keeps every recorded figure verbatim and in file order", () => {
    const data = parseContent({
      stats: [
        { figure: "3.4M+", label: "Instagram views", asOf: "2026-09-18" },
        { figure: "50+", label: "Partners", asOf: "2026-09-18" },
      ],
    });
    expect(stats(data)).toEqual([
      { figure: "3.4M+", label: "Instagram views", asOf: "2026-09-18" },
      { figure: "50+", label: "Partners", asOf: "2026-09-18" },
    ]);
  });

  it("drops a row missing either half, the same rule the reach figures follow", () => {
    const data = parseContent({
      stats: [
        { figure: "TODO", label: "Events" },
        { figure: "400+", label: "TODO" },
        { figure: "15+", label: "Events" },
      ],
    });
    expect(stats(data)).toEqual([{ figure: "15+", label: "Events", asOf: null }]);
  });

  it("returns nothing when content.js has no stats key", () => {
    expect(stats(parseContent({}))).toEqual([]);
  });

  it("ships the four owner figures in content.js, dated", async () => {
    const { default: raw } = await import("../content.js");
    expect(stats(parseContent(raw))).toEqual([
      { figure: "3.4M+", label: "Social media views", asOf: "2026-09-18" },
      { figure: "50+", label: "Partners", asOf: "2026-09-18" },
      { figure: "400+", label: "In the community", asOf: "2026-09-18" },
      { figure: "15+", label: "Events", asOf: "2026-09-18" },
    ]);
  });
});

describe("championRows", () => {
  it("prints every season in content.js order, a missing champion or venue as null", () => {
    const data = parseContent({
      seasons: [
        { season: 7, champion: "TODO", venue: "TODO", albumId: "TODO", driveFolder: "TODO" },
        { season: 6, champion: "Spain", venue: "Athlete 360", albumId: "szn-6" },
      ],
    });
    expect(championRows(data)).toEqual([
      { id: "szn-7", name: "4 x 4 Series SZN 7", champion: null, venue: null, photos: null },
      { id: "szn-6", name: "4 x 4 Series SZN 6", champion: "Spain", venue: "Athlete 360", photos: "/albums/szn-6" },
    ]);
  });

  it("opens the on-site album first and falls back to the Drive folder", () => {
    const data = parseContent({
      seasons: [
        { season: 2, albumId: "szn-2", driveFolder: "https://drive.google.com/x" },
        { season: 1, albumId: "TODO", driveFolder: "https://drive.google.com/y" },
      ],
    });
    expect(championRows(data).map((row) => row.photos)).toEqual([
      "/albums/szn-2",
      "https://drive.google.com/y",
    ]);
  });
});

describe("resultRows", () => {
  it("keeps a credited season photo without implying a recorded winner", () => {
    const data = parseContent({ seasons: [{ season: 5, champion: "TODO", photo: "/gallery/szn-5-hero.webp", photoCredit: "ThePapare" }] });
    expect(resultRows(data)[0]).toMatchObject({ photoCredit: "ThePapare", champion: null });
  });
  it("lists every season, then every competition, with nothing recorded as null", () => {
    const data = parseContent({
      seasons: [
        { season: 6, champion: "Spain", runnerUp: "TODO", date: "TODO", venue: "Athlete 360", albumId: "szn-6" },
        { season: 5, champion: "TODO", venue: "TODO", albumId: "TODO", driveFolder: "TODO" },
      ],
      competitions: [
        { name: "Turf Wars", champion: "TODO", runnerUp: "TODO", date: "26 July 2025", venue: "Club Fusion" },
        { name: "Division 0", albumId: "TODO", driveFolder: "https://drive.google.com/d" },
      ],
    });
    expect(resultRows(data)).toEqual([
      { id: "szn-6", name: "4 x 4 Series SZN 6", date: null, venue: "Athlete 360", champion: "Spain", runnerUp: null, photos: "/albums/szn-6", photo: null, photoAlt: null, photoCredit: null },
      { id: "szn-5", name: "4 x 4 Series SZN 5", date: null, venue: null, champion: null, runnerUp: null, photos: null, photo: null, photoAlt: null, photoCredit: null },
      { id: "turf-wars", name: "Turf Wars", date: "26 July 2025", venue: "Club Fusion", champion: null, runnerUp: null, photos: null, photo: null, photoAlt: null, photoCredit: null },
      { id: "division-0", name: "Division 0", date: null, venue: null, champion: null, runnerUp: null, photos: "https://drive.google.com/d", photo: null, photoAlt: null, photoCredit: null },
    ]);
  });
  it("uses a competition's wide photo in the row when it has one", () => {
    const data = parseContent({
      seasons: [],
      competitions: [
        { name: "Turf Wars", photo: "/tall.webp", widePhoto: "/wide.webp" },
        { name: "Division 0", photo: "/only.webp", widePhoto: "TODO" },
      ],
    });
    expect(resultRows(data).map((r) => r.photo)).toEqual(["/wide.webp", "/only.webp"]);
  });
});
