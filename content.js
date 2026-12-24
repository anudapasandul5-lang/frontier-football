/* ===========================================================================
   FRONTIER FOOTBALL - SITE CONTENT
   ===========================================================================

   This is the file you edit to change what the Champions & Honours section
   shows on the website. You do not need to touch anything else.

   HOW TO EDIT
   -----------
   - Anything between quotes is text the website shows. Change the words
     inside the quotes, keep the quotes.
   - Anything after a // is a note to you. The website ignores those lines.
   - If we do not know something yet, leave it as "TODO". The website then
     leaves that line out completely rather than showing a blank or a guess.
   - Save the file and push it to GitHub. The site rebuilds itself.

   THE ONE RULE
   ------------
   Never type a champion, runner-up, Golden Boot or Golden Glove we are not
   sure about. A wrong name on the site is worse than a missing one. If you
   are unsure, leave "TODO" - or write "TODO: check with the lads", which the
   site still treats as unknown.

   ADDING A WHOLE SEASON
   ---------------------
   Copy one of the { ... } blocks below, paste it in the list where you want
   it to appear, and change the numbers and names. Newest season goes first.

   ADDING A COMPETITION THAT IS NOT A SEASON
   -----------------------------------------
   Tournaments like Division 0 are not seasons of the 4x4 Series, so they live
   in their own `competitions` list further down instead of in `seasons`.

   ADDING A CHAMPIONS PHOTO
   ------------------------
   Put the picture file in the `public/champions/` folder, then write its name
   in the `photo` line as "/champions/whatever-you-called-it.webp". Leave it as
   "TODO" and the card simply has no picture - nothing breaks.
   The pictures already there were cut out of the champions posts on Instagram:
   the poster wording and sponsor logos were trimmed off so only the team is
   left, which stops the old orange-and-blue artwork fighting our colours.
   =========================================================================== */

export default {
  // Signed-off website copy containing event facts (owner, 2026-10-07).
  milestones: "It started with Ground 0. Then came Turf Wars, the 4 x 4 Series, watch parties and Division 0, our FC 26 tournament. Every one added another chapter. The numbers below show how far it has come.",
  // Each story's collage on the Community page. Photos must be landscape.
  communityStories: [
    { name: "Ground 0", body: "It all began here. One night on turf in Colombo, in 2024. Players came with something to prove, the crowd came to see it, and nobody who was there forgot it. Every Frontier night since traces back to this one.",
    credit: "Photos: ThePapare",
    photos: [
      { src: "/pages/story-ground-zero-1.webp", alt: "Two players race for the ball in a women's match at Ground 0" },
      { src: "/pages/story-ground-zero-2.webp", alt: "A player drives at two defenders at Ground 0" },
      { src: "/pages/story-ground-zero-3.webp", alt: "Two players square up over the ball at Ground 0" },
    ] },
    { name: "4 x 4 Series", body: "Six seasons. One venue. The same turf, new rivalries every season, and a place that started to feel like home. Every season added more faces, more goals and more stories worth telling.",
    photos: [
      { src: "/pages/story-4x4-1.webp", alt: "A player drives forward behind the net at 4 x 4 Series SZN 6" },
      { src: "/pages/story-4x4-2.webp", alt: "A goalkeeper waits beside the ball at 4 x 4 Series SZN 6" },
      { src: "/pages/story-4x4-3.webp", alt: "Players battle for the ball through the fence at 4 x 4 Series SZN 6" },
    ] },
    { name: "Watch Parties", body: "The big games hit different when you watch them together. Strangers turned into friends, every goal got a roar, and every heartbreak was shared by the whole room.",
    photos: [
      { src: "/pages/story-watch-1.webp", alt: "An England supporter punches the air at the Spain v France watch party" },
      { src: "/pages/story-watch-2.webp", alt: "A supporter in an Argentina shirt at the Norway v England watch party" },
      { src: "/pages/story-watch-3.webp", alt: "Supporters share a table at the World Cup final watch party" },
    ] },
    { name: "Division 0", body: "Football without the grass. Controllers in hand, Division 0 gave the game another pitch. The pride was the same, the bragging rights were the same and so was the love of the game.",
    photos: [
      { src: "/pages/story-division-0-1.webp", alt: "Players and friends follow a Division 0 match on screen at Pixels N Pints" },
      { src: "/pages/story-division-0-2.webp", alt: "Friends sit together on sofas, one holding a controller, at Pixels N Pints" },
    ] },
  ],
  aboutIntro: "Frontier Football started in Colombo in 2024 with one night on turf and a simple dream: Sri\u00a0Lankan football deserves the biggest stage. Two years in, and growing every day.",

  // Every season of the 4x4 Series, newest first.
  seasons: [
    {
      // The season number. Shows on the card as "SZN 6". Just the number.
      season: 6,
      // Which album on this site the "View photos" button opens. It matches a
      // file in public/albums/, written by `npm run albums:sync`. Leave it as
      // "TODO" and the card still shows, saying the photos are on the way.
      albumId: "szn-6",
      // The team that won. This is the main thing on the card. If it is TODO,
      // the card says "Not recorded yet" instead.
      champion: "Ramadan FC",
      // A short line under the champion, for anything unusual about the
      // season. Leave it as "TODO" if there is nothing to say.
      note: "World Cup Edition",
      // The team that finished second.
      runnerUp: "TODO",
      // Top scorer of the season.
      goldenBoot: "TODO",
      // Best goalkeeper of the season.
      goldenGlove: "TODO",
      // Picture of the winning team. Lives in `public/champions/`.
      photo: "/champions/szn-6.webp",
      widePhoto: "/champions/szn-6-close.webp", // cut in close for the Hall of Fame row (Thariq, 2026-12-24)
      // What the picture shows, read aloud to anyone using a screen reader.
      // Leave as "TODO" and a plain description is written for you.
      photoAlt: "The 4 x 4 Series SZN 6 champions lined up on the pitch beside the trophy.",
      // WHEN it ran and WHERE.
      //
      // Every date is still blank. Leave one as "TODO" and the About page's
      // timeline simply prints that line shorter - it never guesses a month.
      //
      // The venues came from the owner on 2026-09-03: every season of the 4x4
      // Series was played at Athlete 360 and Division 0 was at Pixels N Pints. The watch parties are still blank -
      // nobody has said which venue hosted which night.
      // Owner, 2026-12-22: show no venue names, so the venue lines of seasons and competitions are gone.
      date: "TODO",
      // Link to this season's full photo folder on Google Drive. Paste the
      // folder's share link here and a card for SZN 6 appears on the photos
      // page with a working button. Leave it as "TODO" and the card still shows,
      // saying the photos are on the way.
      driveFolder: "https://drive.google.com/drive/folders/1CstLyLWgy79Yqp0d-NQ3Rnux1-MAbxeR",
    },
    {
      season: 5,
      // The photos are ThePapare's (album 13152), imported with
      // `npm run albums:papare -- szn-5`. Photographer marks and credit remain
      // visible on the selected photograph and the complete album.
      albumId: "szn-5",
      champion: "Panadura FC", // owner, 2026-12-02
      note: "TODO",
      runnerUp: "TODO",
      goldenBoot: "TODO",
      goldenGlove: "TODO",
      // Photos-only selection, 2026-10-14: credited SZN5 trophy photograph.
      photo: "/champions/szn-5.webp", // cut in from the left (Thariq, 2026-12-24)
      photoCredit: "ThePapare",
      photoAlt: "Players raise the trophy together after 4 x 4 Series SZN 5; photograph by ThePapare",
      date: "TODO",
      // Link to this season's full photo folder on Google Drive. Paste the
      // folder's share link here and a card for SZN 5 appears on the photos
      // page with a working button. Leave it as "TODO" and the card still shows,
      // saying the photos are on the way.
      driveFolder: "TODO",
    },
    {
      season: 4,
      // Which album on this site the "View photos" button opens. It matches a
      // file in public/albums/, written by `npm run albums:sync`. Leave it as
      // "TODO" and the card still shows, saying the photos are on the way.
      albumId: "szn-4",
      champion: "Panthera FC",
      note: "TODO",
      runnerUp: "TODO",
      goldenBoot: "TODO",
      goldenGlove: "TODO",
      photo: "/champions/szn-4-lift.webp", // Thariq asked for a better photo, 2026-12-24
      photoAlt: "Panthera FC players lift the trophy and cheer after 4 x 4 Series SZN 4",
      date: "TODO",
      // Link to this season's full photo folder on Google Drive. Paste the
      // folder's share link here and a card for SZN 4 appears on the photos
      // page with a working button. Leave it as "TODO" and the card still shows,
      // saying the photos are on the way.
      driveFolder: "https://drive.google.com/drive/folders/1aqiStgYq6IRnL-Ev2GdEDWDu4HgzrpZu",
    },
    {
      season: 3,
      // Which album on this site the "View photos" button opens. It matches a
      // file in public/albums/, written by `npm run albums:sync`. Leave it as
      // "TODO" and the card still shows, saying the photos are on the way.
      albumId: "szn-3",
      champion: "Ramadan FC",
      note: "TODO",
      runnerUp: "TODO",
      goldenBoot: "TODO",
      goldenGlove: "TODO",
      photo: "/champions/szn-3.webp",
      widePhoto: "/champions/szn-3-close.webp", // cut in close for the Hall of Fame row (Thariq, 2026-12-24)
      photoAlt: "Ramadan FC with medals and the 4 x 4 Series SZN 3 trophy",
      date: "TODO",
      // Link to this season's full photo folder on Google Drive. Paste the
      // folder's share link here and a card for SZN 3 appears on the photos
      // page with a working button. Leave it as "TODO" and the card still shows,
      // saying the photos are on the way.
      driveFolder: "https://drive.google.com/drive/folders/1n3WeRh87N8bBVia1gQJ5pafeCrXkc9Bn",
    },

    // SZN 1 and SZN 2. Nothing about these two has been confirmed yet, so
    // every line is "TODO" and the cards show "Not recorded yet" rather than
    // a guess. Fill the names in as they come.
    {
      season: 2,
      // Which album on this site the "View photos" button opens. It matches a
      // file in public/albums/, written by `npm run albums:sync`. Leave it as
      // "TODO" and the card still shows, saying the photos are on the way.
      albumId: "szn-2",
      champion: "Ramadan FC",
      note: "TODO",
      runnerUp: "TODO",
      goldenBoot: "TODO",
      goldenGlove: "TODO",
      // A group photo with the "4x4 Series Champions" cup (SZN 2 Drive folder,
      // 03 Group Photos, DSC_1827, 2026-10-20). The team is not named in the
      // photo. Champion from Arshad (WhatsApp, 2026-10-20): "szn 1-3 RFC".
      photo: "/champions/szn-2.webp",
      widePhoto: "/champions/szn-2-close.webp", // cut in close for the Hall of Fame row (Thariq, 2026-12-24)
      photoAlt: "Players pose with the 4 x 4 Series Champions trophy at SZN 2",
      date: "TODO",
      // Link to this season's full photo folder on Google Drive. Paste the
      // folder's share link here and a card for SZN 2 appears on the photos
      // page with a working button. Leave it as "TODO" and the card still shows,
      // saying the photos are on the way.
      driveFolder: "https://drive.google.com/drive/folders/1G5VcXwTNeIMI_K7eSrRf0ndZalg_8S66",
    },
    {
      season: 1,
      // Which album on this site the "View photos" button opens. It matches a
      // file in public/albums/, written by `npm run albums:sync`. Leave it as
      // "TODO" and the card still shows, saying the photos are on the way.
      albumId: "szn-1",
      champion: "Ramadan FC",
      note: "TODO",
      runnerUp: "TODO",
      goldenBoot: "TODO",
      goldenGlove: "TODO",
      // _DSC4404 (owner, 2026-10-28), cropped to the header and the ball,
      // clear of the Frontier crest and the REIGNITE wordmark (HOUSE-RULES s6).
      photo: "/champions/szn-1.webp",
      photoAlt: "Gaurav, number 8, and a player in white go up for a header at 4 x 4 Series SZN 1",
      date: "TODO",
      // Link to this season's full photo folder on Google Drive. Paste the
      // folder's share link here and a card for SZN 1 appears on the photos
      // page with a working button. Leave it as "TODO" and the card still shows,
      // saying the photos are on the way.
      driveFolder: "https://drive.google.com/drive/folders/18fxPlbuFWK1KWtKPedgNnm3DbIxw4VKW",
    },
  ],

  // Competitions that are NOT seasons of the 4x4 Series. Each one gets its own
  // card at the end of the grid. To add another, copy a { ... } block below and
  // change the words. To take one off the site, delete its block.
  competitions: [
    {
      // Frontier's first tournament, from before the rebrand. Shown with no
      // year, on purpose. It ran as the "Frontier Futsal Tournament" (that is
      // ThePapare's title for the album); the owner renamed it here on
      // 2026-09-24, then Ground 0 on 2026-10-07. The albumId stays unchanged.
      // Shown as "Ground 0", not "Ground Zero" (owner, 2026-12-02).
      name: "Ground 0",
      // The photos are ThePapare's (album 10932), imported with
      // `npm run albums:papare -- frontier-futsal`. They are watermarked, so
      // the album credits "Photos: ThePapare". The owner picked one for the
      // gallery card, one for the Who We Are tile and one for the top of the
      // album page (2026-12-24). The album page prints photoCredit below.
      albumId: "frontier-futsal",
      // true = it ran before the 4x4 Series, so it comes first in the gallery
      // tabs and on the About page's timeline.
      beforeSeries: true,
      note: "TODO",
      // Winners from Arshad (WhatsApp, 2026-10-20): "ground zero - clowns fc".
      // The runner-up is still unknown.
      champion: "Clowns FC",
      runnerUp: "TODO",
      // Owner-approved 2026-09-23: a ThePapare photograph, with its Milinda
      // Deshan/ThePapare watermark and credit kept. Refreshed 2026-10-28 from
      // the owner's photo folder: the champions with the trophy.
      photo: "/champions/ground-zero.webp",
      widePhoto: "/champions/ground-zero-close.webp", // cut in close for the Hall of Fame row (Thariq, 2026-12-24)
      photoAlt: "The Ground 0 champions hold the trophy at Club Fusion; photograph by ThePapare",
      photoCredit: "Milinda Deshan / ThePapare",
      date: "TODO",
      // Club Fusion signage is visible in ThePapare's photos. Confirm before
      // writing it here.
      venue: "TODO",
      driveFolder: "TODO",
    },
    {
      // Back on the site (owner, 2026-10-07: "add turf wars throughout the
      // site"). It ran after Ground 0 and before the 4x4 Series.
      name: "Turf Wars",
      beforeSeries: true,
      // TODO: the owner is sending the Google Drive photo folder. Add it to
      // the ALBUMS map, run `npm run albums:sync`, then set albumId to
      // "turf-wars" and paste the share link into driveFolder.
      albumId: "TODO",
      note: "TODO",
      // Owner, 2026-10-28 (was Panthera FC).
      champion: "Galacticos FC",
      runnerUp: "TODO",
      photo: "/champions/turf-wars-champions.webp",
      widePhoto: "/champions/turf-wars-champions-close.webp", // cut in close for the Hall of Fame row (Thariq, 2026-12-24)
      photoAlt: "Galacticos FC players hold the Frontier Turf Wars trophy",
      // Source: Frontier's own Turf Wars poster (Instagram cache, 2026-09-22):
      // "Club Fusion, Boralesgamuwa, July 26th 2025".
      // Owner, 2026-12-22: do not show this date.
      date: "TODO",
      driveFolder: "TODO",
    },
    {
      // The name shown on the card. A competition with no name is skipped, so
      // this is the one line that must be filled in.
      name: "Division 0",
      // Which album on this site the "View photos" button opens. It matches a
      // file in public/albums/, written by `npm run albums:sync`. Leave it as
      // "TODO" and the card still shows, saying the photos are on the way.
      albumId: "division-0",
      // "PS5 FC26 Tournament" is how it is described in the Instagram post
      // announcing it. Add the month here too once you confirm it: the recap
      // post went up on 28 July 2026, so it looks like July, but that is a
      // guess from a post date and is not written on the site.
      note: "PS5 FC26 tournament",
      champion: "Yashen Caldera",
      runnerUp: "TODO",
      // The winner holding the trophy at Pixels N Pints (photo supplied by the
      // owner in chat, 2026-10-20).
      photo: "/champions/division-0.webp",
      widePhoto: "/champions/division-0-close.webp", // cut in close for the Hall of Fame row (Thariq, 2026-12-24)
      photoAlt: "The Division 0 winner holds the trophy beside a Frontier screen at Pixels N Pints",
      date: "TODO",
      // Link to the full photo folder for Division 0 on Google Drive.
      // Paste the folder's share link here. Leave it as "TODO" and the card
      // still shows, saying the photos are on the way.
      driveFolder: "https://drive.google.com/drive/folders/1fkDf7Igl7RtVIKxxxeuGikZqo6Eg7se1",
    },
  ],

  // ==========================================================================
  // WATCH-ALONGS - nights we all watched football together.
  //
  // These are NOT tournaments. A tournament is football Frontier ran, and it has
  // a champion. A watch-along is football Frontier watched: a screen, a venue and
  // a crowd. They get their own group on the gallery page so the two never sit
  // under the same heading.
  //
  // TO ADD ONE: copy a { ... } block, change the words. To take one off the
  // site, delete its block. A block with no name is skipped.
  //
  // ONE ENTRY OR MANY? Both work. If all your watch-along photos live in one
  // Drive folder, keep the single "World Cup" entry below and point it there. If
  // you kept a folder per match, make one block per match instead and name them
  // whatever you called them.
  // ==========================================================================
  // WHERE THE WATCH PARTIES SIT ON THE ABOUT PAGE'S TIMELINE.
  //
  // The watch parties did not happen after the seasons, they happened in the
  // middle of SZN 4, 5 and 6 (owner, 3 September 2026). Write the season number
  // they ran alongside here and the timeline grows a branch at that point.
  //
  // Put "TODO" instead and the branch simply hangs off the end of the run,
  // which is what it did before anybody said when they happened.
  watchAlongsAfter: 5,

  // Names per the owner, 2026-12-02: the stage before the colon prints in yellow.
  watchAlongs: [
    {
      // The name shown on the card. This is the one line that must be filled in.
      // Shown as "WC 2026 ..." (owner, 2026-12-02); alt text keeps "World Cup" for screen readers.
      name: "WC 2026 Final: Spain vs Argentina",
      // Which album on this site the "View photos" button opens. It matches a
      // file in public/albums/, written by `npm run albums:sync`. Leave it as
      // "TODO" and the card still shows, saying the photos are on the way.
      albumId: "wa-final-esp-arg",
      // A short line under the name. The month, or which matches it covered.
      note: "TODO",
      // A picture from the night. Put the file in the public/champions/ folder
      // and write its name here, the same way the champion photos work.
      photo: "/champions/wa-final-esp-arg.webp",
      photoAlt: "Fans with Spain and Argentina flags at the World Cup final watch party",
      date: "TODO",
      venue: "TODO",
      // The Google Drive folder holding the photos from this night.
      driveFolder: "https://drive.google.com/drive/folders/1hOfEz1uHcPT0fx8Ca4Dv86bhcj7WMMsU",
    },
    {
      name: "WC 2026 Semi-final: England vs Argentina",
      albumId: "wa-semi-eng-arg",
      note: "TODO",
      photo: "/champions/wa-semi-eng-arg.webp",
      photoAlt: "Supporters punch the air at the England v Argentina watch party",
      date: "TODO",
      venue: "TODO",
      driveFolder: "https://drive.google.com/drive/folders/1MFdyJn1AwLtSq_Flkg8PB_EqFX1a15CV",
    },
    {
      name: "WC 2026 Semi-final: Spain vs France",
      albumId: "wa-semi-esp-fra",
      note: "TODO",
      photo: "/champions/wa-semi-esp-fra.webp",
      photoAlt: "Friends in Paris Saint-Germain shirts sit together at the Spain v France watch party",
      date: "TODO",
      venue: "TODO",
      driveFolder: "https://drive.google.com/drive/folders/15y_x5dnOdsGQvmjPm0JaIqeLpoGWB5BM",
    },
    {
      name: "WC 2026 Quarter-final: Norway vs England",
      albumId: "wa-norway-england",
      note: "TODO",
      photo: "/champions/wa-norway-england.webp",
      photoAlt: "Supporters leap up with their arms raised at the Norway v England watch party",
      date: "TODO",
      venue: "TODO",
      driveFolder: "https://drive.google.com/drive/folders/1CZXXR7ZNFmPaOFudf8wDXNlPFlaKnxlh",
    },
    {
      // Not part of the same run of matches as the four above, but it is still
      // a night in front of a screen, so it belongs in this group.
      name: "Champions League Final: Arsenal vs PSG", // "Night" dropped (owner, 2026-12-02)
      albumId: "wa-ucl-final-night",
      note: "TODO",
      photo: "/champions/wa-ucl-final-night.webp",
      photoAlt: "Two supporters embrace during the Champions League final watch party",
      date: "TODO",
      venue: "TODO",
      driveFolder: "https://drive.google.com/drive/folders/1LI43OOBwg14x5l5h-E3OTw5f2z-kGyXe",
    },
  ],

  // ==========================================================================
  // THE HOME PAGE PICTURE ROW - the strip that scrolls sideways near the bottom
  // of the front page. It is a preview. The full sets live on the gallery page.
  //
  // HOW TO CHANGE A PICTURE
  //   Put the new file in the `public/gallery/` folder, then change the `src`
  //   line below to its name. Write a new `alt` line describing what the
  //   picture shows. That is all.
  //
  // WHAT EACH LINE MEANS
  //   src     the file. Ending in .mp4 makes it a clip, anything else a photo.
  //   poster  clips only. The still picture shown until someone taps play.
  //           A clip without one is left off the site.
  //   alt     read aloud to anyone using a screen reader. Describe only what
  //           you can actually see. Never name a team, a player, a place or a
  //           date unless it is written in the picture itself.
  //   width   the picture's size in pixels. These only reserve the right
  //   height  amount of space so the row does not jump about while the
  //           pictures load. If you swap a picture and do not know its size,
  //           delete both lines: the site holds a normal wide slot instead.
  //
  // EVERY PHOTOGRAPH HERE IS LANDSCAPE, ON PURPOSE
  //   The row sizes each card to the picture's own shape, so one upright
  //   picture in a row of wide ones makes the whole strip taller and leaves
  //   the wide ones looking shrunken beside it. Clips are the exception: the
  //   footage is phone-shot and mostly upright, so clips live behind the CLIPS
  //   button and appear nowhere else. If you add a photograph, add a wide one.
  //
  // WHERE THESE CAME FROM
  //   The photographs were picked out of Frontier's own Google Drive, from the
  //   season and watch-along folders the gallery page already links to. The two
  //   clips are from Frontier's Instagram, which is where the whole row used to
  //   come from. Posters and announcement graphics are still deliberately left
  //   out: they carry their own lettering and their own colours, which fight
  //   the site's. Two Instagram photographs remain unusable because ThePapare's
  //   photographer's copyright notice is printed across them, and that is not
  //   ours to crop off.
  //
  //   Most Drive photographs carry a burned-in Frontier, 4x4, HYPE, REIGNITE or
  //   MAIN mark in the bottom corners. Those marks were measured and cropped
  //   off before the files were saved, so nothing here ships a logo nobody
  //   meant to publish. Two otherwise good frames were dropped instead of
  //   cropped, because the badge sat too far up the picture to cut without
  //   cutting the subject too. See docs/HOUSE-RULES.md.
  // ==========================================================================
  gallery: [
    // ---- On the pitch ----
    {
      src: "/gallery/p01.webp",
      alt: "A player slides in to win the ball as an attacker shields it on the turf.",
      tag: "On the pitch",
      width: 1280,
      height: 921,
    },
    {
      src: "/gallery/p02.webp",
      alt: "Two players stretch for a loose ball in front of an open goal.",
      tag: "On the pitch",
      width: 1280,
      height: 708,
    },
    {
      src: "/gallery/p03.webp",
      alt: "A player strikes the ball under floodlights with palm trees behind the cage.",
      tag: "On the pitch",
      width: 1280,
      height: 708,
    },
    {
      src: "/gallery/p04.webp",
      alt: "Two players go one on one over the ball in the middle of the pitch.",
      tag: "On the pitch",
      width: 1280,
      height: 666,
    },
    {
      src: "/gallery/p05.webp",
      alt: "A player shoots while spectators watch from the sideline tents.",
      tag: "On the pitch",
      width: 1280,
      height: 649,
    },
    {
      src: "/gallery/p06.webp",
      alt: "A player shapes to shoot during a daytime match.",
      tag: "On the pitch",
      width: 1280,
      height: 853,
    },
    {
      src: "/gallery/p07.webp",
      alt: "Players crowd the ball in a tight midfield battle.",
      tag: "On the pitch",
      width: 1280,
      height: 649,
    },
    {
      src: "/gallery/p08.webp",
      alt: "Two players sprint shoulder to shoulder chasing the ball.",
      tag: "On the pitch",
      width: 1280,
      height: 658,
    },

    // ---- Off the pitch ----
    {
      src: "/gallery/p09.webp",
      alt: "A team lines up for a portrait on the pitch at dusk.",
      tag: "Off the pitch",
      width: 1280,
      height: 708,
    },
    {
      src: "/gallery/p10.webp",
      alt: "Two players embrace after the final whistle.",
      tag: "Off the pitch",
      width: 1280,
      height: 649,
    },
    {
      src: "/gallery/p11.webp",
      alt: "A winning side lifts the trophy in front of a Frontier banner.",
      tag: "Off the pitch",
      width: 1280,
      height: 658,
    },
    {
      src: "/gallery/p12.webp",
      alt: "Two teams line up with medals and the cup after the final.",
      tag: "Off the pitch",
      width: 1280,
      height: 658,
    },
    {
      src: "/gallery/p13.webp",
      alt: "Players crowd around the screens at the FIFA tournament.",
      tag: "Off the pitch",
      width: 1280,
      height: 853,
    },

    // ---- Watch-alongs ----
    {
      src: "/gallery/p14.webp",
      alt: "Fans throw their arms up as the match turns on the big screen.",
      tag: "Watch-alongs",
      width: 1280,
      height: 649,
    },
    {
      src: "/gallery/p15.webp",
      alt: "A room full of football shirts celebrating a goal together.",
      tag: "Watch-alongs",
      width: 1280,
      height: 649,
    },
    {
      src: "/gallery/p16.webp",
      alt: "A packed venue watching the match on the screens.",
      tag: "Watch-alongs",
      width: 1280,
      height: 649,
    },
    {
      src: "/gallery/p17.webp",
      alt: "Fans leap out of their seats in front of the projector screen.",
      tag: "Watch-alongs",
      width: 1280,
      height: 854,
    },
    {
      src: "/gallery/p18.webp",
      alt: "A full house watching the match under the green glow of the bar.",
      tag: "Watch-alongs",
      width: 1280,
      height: 854,
    },
    {
      src: "/gallery/p19.webp",
      alt: "Fans in football shirts raise their arms at the line-up reveal.",
      tag: "Watch-alongs",
      width: 1280,
      height: 854,
    },

    // ---- Clips. Only the CLIPS filter shows these. ----
    {
      // A clip. `poster` is the still that shows until someone opens it.
      src: "/gallery/v01.mp4",
      poster: "/gallery/v01.webp",
      alt: "A player rests a boot on the ball beside a training cone under floodlights.",
      tag: "On the pitch",
      width: 1200,
      height: 678,
    },
    {
      src: "/gallery/v02.mp4",
      poster: "/gallery/v02.webp",
      alt: "Two players compete for the ball during a game.",
      tag: "On the pitch",
      width: 675,
      height: 1200,
    },
    {
      src: "/gallery/v03.mp4",
      poster: "/gallery/v03.webp",
      alt: "Someone walks through a watch-along venue while the match plays on the big screen.",
      tag: "Watch-alongs",
      width: 540,
      height: 960,
    },
    {
      src: "/gallery/v04.mp4",
      poster: "/gallery/v04.webp",
      alt: "Supporters in football shirts watching the match from armchairs, one grinning.",
      tag: "Watch-alongs",
      width: 540,
      height: 960,
    },
  ],

  // ==========================================================================
  // PARTNERS - the brands and places that have appeared alongside Frontier.
  //
  // THE WORD MATTERS. These are called "partners", not "sponsors". A sponsor is
  // someone who paid. Nobody has told us which of these paid and which did not,
  // so calling any of them a sponsor would be putting a money deal on the site
  // that we cannot back up. If you know that one of them sponsored Frontier,
  // tell whoever is building the site and they will add that properly.
  //
  // WHO PAID (owner, 2026-09-22): HypeBam, IODEX, Reignite, Seixed and
  // Address.lk paid money. ThePapare is a media partner; Red Bull gave product
  // and branding. The site still calls everyone "partner" until a
  // past-delivery section is designed (plan T5).
  //
  // THE NAMES are written exactly the way they appear in Frontier's own posts.
  // Nine of them are Instagram handles, so they start with an @. Sofascore and
  // ThePapare were written as company names rather than handles, so they do not.
  //
  // WHY EVERY LINK IS EMPTY. We worked out what each Instagram address probably
  // is, but nobody has clicked them to check. If one letter is wrong, the link
  // goes to a stranger's account with Frontier's name next to it. So they are
  // all left as TODO. Open the nine addresses in the handover note, check each
  // one is the right business, then paste it in below. The name turns into a
  // link the moment you do.
  //
  // ADDING A LOGO. Put the picture file in the `public/partners/` folder, then
  // write its name in the `logo` line, like "/partners/whoever.webp". The
  // picture replaces the text and nothing else on the page moves.
  //
  // THE LOGOS BELOW were traced from each brand's own website, Facebook page or
  // Instagram profile picture, then flattened to one flat cream colour so the
  // whole strip reads as one set on the dark band. Every mark is the brand's
  // own; nothing was invented. Replace any file in `public/partners/` with a
  // cleaner one from the brand and it drops straight in.
  //
  // STILL TEXT: @iodexsrilanka, Seixed and Reignite. Checked again
  // 2026-10-27: iodex.lk only serves a 97px logo (blurry when scaled), and the
  // other two have no findable logo online. Each shows as its name until
  // someone supplies a real file. Red Bull's wordmark (Wikimedia Commons,
  // public-domain text logo) is in its own red, like the other colour marks.
  //
  // 2026-11-27, owner: every logo is now one same-size 4:3 tile in
  // public/partners/tiles/, made from the best real file found (brand site,
  // Facebook page picture at 720px, or the earlier cutout when nothing better
  // existed: Address, Nutrimax, Athlete 360, Reignite, Iodex). Logos with their
  // own coloured ground keep it; the rest sit on white. A new logo needs a
  // 640x480 tile the same way, or it will not match the others.
  // 2026-12-02, owner: logos must read the same size. After adding or
  // replacing a tile, run `node scripts/partner-tiles.mjs` to resize it to match, the site shows the tile itself (no circle, owner 2026-12-02).
  // TO ADD A PARTNER: copy a { ... } line and change the name.
  // TO REMOVE ONE: delete its line.
  // ==========================================================================
  partners: [
    { name: "@main.sportsbar", brand: "Main Sports Bar", logo: "/partners/tiles/main-sports-bar.webp", url: "TODO" },
    { name: "@address.lk", brand: "Address", logo: "/partners/tiles/address.webp", url: "TODO" },
    { name: "@iodexsrilanka", brand: "Iodex Sri\u00a0Lanka", logo: "/partners/tiles/iodex.webp", url: "TODO" },
    { name: "@nutrimax.iso", brand: "Nutrimax", logo: "/partners/tiles/nutrimax.webp", url: "TODO" },
    { name: "Sofascore", logo: "/partners/tiles/sofascore.svg", url: "TODO" },
    { name: "@shirtshack.lk", brand: "Shirt Shack", logo: "/partners/tiles/shirt-shack.webp", url: "TODO" },
    { name: "@drinkhypebam", brand: "Hype Bam", logo: "/partners/tiles/hype-bam.webp", url: "TODO" },
    { name: "ThePapare", logo: "/partners/tiles/thepapare.webp", url: "TODO" },
    { name: "@athlete360_sl", brand: "Athlete 360", logo: "/partners/tiles/athlete-360.webp", url: "TODO" },
    // Added 2026-09-22 on the owner's word. Seixed co-presented Division 0 with
    // @address.lk; Reignite ran on-site stands; Red Bull did branding, an
    // activation and drinks at the Alpha Tournament. Names as brands, not
    // handles, until someone checks each handle.
    { name: "Seixed", logo: "/partners/tiles/seixed.webp", url: "TODO" },
    { name: "Reignite", logo: "/partners/tiles/reignite.webp", url: "TODO" },
    { name: "Red Bull", logo: "/partners/tiles/red-bull.svg", url: "TODO" },
    // Added 2026-10-28 on the owner's word, logos supplied by the owner.
    { name: "The Vibe", brand: "The Vibe, styled by Abans", logo: "/partners/tiles/the-vibe.webp", url: "TODO" },
    { name: "Crepe Runner", logo: "/partners/tiles/crepe-runner.webp", url: "TODO" },
    { name: "Pixels N Pints", logo: "/partners/tiles/pixels-n-pints.webp", url: "TODO" },
    // Added 2026-12-02 on the owner's word. Logo: Wikimedia Commons
    // File:Under_armour_logo.svg (public domain).
    { name: "Under Armour", logo: "/partners/tiles/under-armour.svg", url: "TODO" },
  ],

  // ==========================================================================
  // LINKS - everywhere else Frontier lives, in the order they matter.
  //
  // Instagram is first because following Frontier there is the one thing we
  // want a visitor to do. Keep it first.
  //
  // The other four have no address yet. Leave one as TODO and it normally does
  // not appear on the site at all - a link that opens nothing is worse than no
  // link. Paste a real URL in and that tile turns live, in the order it sits in
  // this list. Nothing else needs changing.
  //
  // Facebook, LinkedIn, Sofascore and WhatsApp already have their platform mark
  // built in - the tile draws the logo the moment a real URL is here. Sofascore
  // has no logo and shows its name in the tile instead.
  //
  // `placeholder: true` is the exception: it draws the tile NOW, greyed and
  // unclickable, before the URL exists. On Facebook and LinkedIn today because
  // the owner asked to see them in place. Delete the line the moment the real
  // URL lands - a live tile beside two greyed ones is the point.
  // ==========================================================================
  // ==========================================================================
  // THE PEOPLE who run Frontier.
  //
  // THIS LIST IS EMPTY ON PURPOSE. Nobody has been named yet, and a card with a
  // made-up name on it is worse than no section at all. While the list is empty
  // the whole "who we are" part of the About page is simply not there - no
  // heading, no blank cards, nothing.
  //
  // TO ADD SOMEONE: delete the // in front of the four lines below and fill
  // them in. Copy the block again for each extra person.
  //
  //   name      what they are called. A person with no name is skipped.
  //   role      what they do at Frontier. Leave "TODO" and just the name shows.
  //   photo     a picture of them. Put the file in `public/people/` and write
  //             its name here, like "/people/whoever.webp". Leave it as "TODO"
  //             and the card is text only - nothing breaks.
  //   photoAlt  what the picture shows, read aloud to anyone using a screen
  //             reader. Leave as "TODO" and a plain description is written.
  //
  // ASK FIRST. Do not put somebody's name and face on the site before they have
  // said yes to it.
  // ==========================================================================
  people: [
    // Empty for the 2026-09-24 production release (owner: "hide held parts"):
    // the section stays off the page until a real person who has said yes is
    // added here (see ASK FIRST above).
    // { name: "TODO", role: "TODO", photo: "TODO", photoAlt: "TODO" },
  ],

  // ==========================================================================
  // SUNDAY FOOTBALL LEAGUE - the Community page's one live activity.
  //
  //   details   the facts a team needs before registering. Each one shows as a
  //             label and a value. Replace every TODO with the real answer;
  //             a TODO row is left off the page.
  //   playMessage
  //             what gets typed into WhatsApp for the person behind the one
  //             "Play with us" button (owner, 2026-12-02: one button, not two).
  //             Sent to contact.whatsapp below. Leave it as "TODO" and the
  //             button disappears.
  // ==========================================================================
  league: {
    // 2026-11-27: the league is planned for later, not running. The old time and
    // venue below ("Every Sunday, 7 pm to 10 pm" / "Club Fusion, Borella") have
    // no recorded source for the planned league, so they are held as TODO until
    // the owner confirms them. Put the real values back to show the rows.
    sessionLine: "TODO",
    details: [
      // "TODO" hides a row (2026-09-24 production release: owner chose to hide
      // the unfinished details). Replace TODO with the real answer to show it.
      { label: "Starts", value: "TODO" },
      { label: "When", value: "TODO" }, // was "Every Sunday, 7 pm to 10 pm", unconfirmed
      { label: "Where", value: "TODO" }, // was "Club Fusion, Borella", unconfirmed
      { label: "Format", value: "TODO" },
      { label: "Entry", value: "TODO" },
    ],
    // Enquiries, not registrations (the league is not open yet).
    playMessage: "Hi Frontier, I'd like to play. Please tell me when Sunday Socials open.",
  },

  links: [
    // The main one. Verified live. The 'handle' is what gets printed big on
    // the page, so it is written the way people actually type it.
    {
      name: "Instagram",
      handle: "@frontierfootballl",
      url: "https://www.instagram.com/frontierfootballl/",
    },
    // Frontier's TikTok, supplied by the owner on 2026-08-28.
    // NOTE THE SPELLING: TikTok is @frontierfootball with ONE l at the end.
    // Instagram above is @frontierfootballl with THREE. They are genuinely
    // different handles and neither is a typo of the other - do not "correct"
    // one to match the other.
    {
      name: "TikTok",
      handle: "@frontierfootball",
      url: "https://www.tiktok.com/@frontierfootball",
    },
    // Frontier's Facebook page. Replace "TODO" with the page URL
    // (facebook.com/...) and delete the `placeholder` line to make it live.
    { name: "Facebook", url: "TODO", placeholder: true },
    // Frontier's LinkedIn page. Replace "TODO" with the company/page URL
    // (linkedin.com/...) and delete the `placeholder` line to make it live.
    { name: "LinkedIn", url: "TODO", placeholder: true },
    // The Sofascore page carrying Frontier's results. Named in a post, but the
    // address itself was never written down.
    { name: "Sofascore", url: "TODO" },
    // The WhatsApp community invite link, if one exists.
    { name: "WhatsApp", url: "TODO" },
  ],

  // ==========================================================================
  // CONTACT - what the contact page (/contact.html) offers.
  //
  //   whatsapp  the number people message, WITH the country code. Type it
  //             however you like - "+94 71 234 5678", "+94712345678",
  //             "(+94) 71-234-5678" all work, the spaces and dashes are
  //             stripped for you. This is the one field the page most wants.
  //   email     the address people can write to instead. It matters more than
  //             it looks: a WhatsApp link opened on a laptop that is not signed
  //             in to WhatsApp Web just shows a download page, and a brand
  //             reading the site on a laptop is exactly who this page is for.
  //   partnerMessage / playerMessage
  //             what gets typed into WhatsApp for the person before they send
  //             it. Two of them because the page has two buttons - one for a
  //             brand, one for someone wanting to play - so you can tell which
  //             one they pressed from the message that arrives.
  //
  // Leave whatsapp and email as "TODO" and the page still works: it falls back
  // to the Instagram link above and shows no dead buttons. Fill them in and the
  // buttons appear. Nothing else needs changing.
  // ==========================================================================
  contact: {
    // Supplied by the owner on 2026-11-02 as +94 77 442 6120, replacing the
    // 2026-09-04 number (0763431469). Written in international form because
    // wa.me needs the country code: without it the link does not error, it
    // opens a chat with nobody.
    whatsapp: "+94 77 442 6120",
    // Supplied by the owner on 2026-09-22, replacing the pre-rebrand
    // frontierfutsal@gmail.com. That old account still owns Frontier's Google
    // Drive; only the address printed on the site changed.
    email: "info.frontierfootball@gmail.com",
    partnerMessage: "Hi Frontier, I'd like to talk about partnering.",
    playerMessage: "Hi Frontier, I'd like to play at a future Frontier event.",
  },

  // ==========================================================================
  // COLLABORATE - what the collaborate page (/collaborate.html) shows a brand.
  //
  // This is the page the hero's yellow button sends people to, so it is the
  // page a brand decides on. Two lists:
  //
  //   reach   the numbers. How many people actually see Frontier. Each one is
  //           a `figure` (the number, written however you want it to appear -
  //           "12.4K", "1,200", "45,000") and a `label` saying what it counts.
  //           `asOf` is the date you measured it.
  //   offer   what a partner has really had from Frontier.
  //
  // BOTH LISTS SURVIVE BEING EMPTY. A reach row with either half still "TODO"
  // is left out. Empty the whole list and the numbers band is not on the page
  // at all - no heading, no zeroes, no blank boxes.
  //
  // NEVER GUESS A NUMBER. A follower count a brand can check in ten seconds is
  // the fastest way to lose one. Open Instagram, read the number, type the
  // number, and put today's date in `asOf`.
  // ==========================================================================
  collaborate: {
    reach: [
      // Source: the owner, in session on 2026-09-22. Replaces the invented
      // 2026-09-07 placeholders. Delete a row you cannot measure.
      { figure: "3.4M+", label: "Instagram views", asOf: "2026-09-22" },
      { figure: "914", label: "Instagram followers", asOf: "2026-09-22" },
      { figure: "400+", label: "Growing community", asOf: "2026-09-22" },
      { figure: "50+", label: "Partners", asOf: "2026-09-22" },
      { figure: "15+", label: "Events", asOf: "2026-09-22" },
    ],

    // What a partner has actually had from Frontier. Confirmed by the owner on
    // 2026-09-04. Only put things here that have really happened - this is the
    // part of the page a brand reads to decide whether to reply.
    //
    // "Co-presented", not "named after": Division 0 was announced as a PS5 FC26
    // World Cup Edition WITH @seixed and @address.lk. No competition has ever
    // carried a partner's name, and saying otherwise would be a claim nobody
    // can stand behind (docs/HOUSE-RULES.md sections 7 and 9).
    //
    // REPLACED WHOLESALE ON 2026-09-10 by the owner's call. These five are the
    // "Why collaborate with us" slide of the owner's own 4x4 Series proposal
    // deck, which the Sep-22 brief names as the content source for this page.
    // The four earlier lines were a record of what partners had already had;
    // these five are what Frontier offers. The heading above them, "What a
    // partner gets", reads correctly for either.
    //
    // EACH ROW IS A TITLE AND A BODY. Leave `body` as "TODO" and the row prints
    // as a title on its own; a row with no `title` is dropped entirely, the same
    // both-halves rule the reach rows follow.
    //
    // "football", not "futsal", in all site copy (owner, 2026-09-24; this
    // reverses the earlier call that kept "futsal" as the sport). The dead
    // pre-rebrand handle still never appears (HOUSE-RULES section 7).
    //
    // WHAT WAS DELIBERATELY NOT TAKEN FROM THE DECK. It says Alpha Tournament
    // was "sponsored by Red Bull" and Turf Wars by Hypebam. Hypebam is one of
    // the recorded eleven; Red Bull is not, anywhere on this site. Section 9
    // says never invent a sponsor and section 7 settled that all eleven are
    // called partners rather than sponsors, so putting Red Bull on the page
    // would be two rule breaks at once. It waits for the owner.
    // UPDATE 2026-09-22: the owner confirmed Red Bull (branding, activation and
    // drinks at Alpha Tournament; not paid), so it is now in PARTNERS below.
    // 2026-12-02, owner: longer bodies. Each added line uses only facts recorded
    // in this file (partners notes, Division 0 announcement); no new claims.
    // Owner, 2026-12-02: no partner names in Enhanced visibility or Branding;
    // their example lines became plain offers.
    offer: [
      {
        title: "Enhanced visibility",
        body: "Be in front of football fans at the event and in the posts after it. Your product can be in fans’ hands at our watch parties and in the photos we share after. Our photos and posts carry the night to the people who could not be there.",
        photo: "/pages/offer-visibility-can.webp",
        alt: "A fan drinks a Hype Bam energy drink at a Frontier watch party at Main Sports Bar",
      },
      {
        title: "Community engagement",
        body: "Meet fans face to face. Our watch parties bring supporters together in their team’s colours, flags and all. From 4 x 4 Series match days to big-game nights at Main Sports Bar, you talk to fans where they already are.",
        photo: "/pages/collab-community.webp",
        alt: "Supporters pose with Argentina flags at the World Cup final watch party",
      },
      {
        title: "Customizable opportunities",
        // Owner, 2026-12-02: no partner names in this one.
        body: "Show up in the way that suits your product: pitch-side under the floodlights, a branded activation, drinks on the night or a stand on site. Tell us what you want to try and we will shape it around the event.",
        photo: "/pages/offer-custom.webp",
        alt: "A hand holds up an Iodex spray under the pitch floodlights",
      },
      {
        title: "Product distribution",
        body: "Put your product in players’ hands. Partner prize boxes went to the winners at the SZN 6 presentation. Drinks, samples or prizes: fans try your product on the night, not just see it.",
        photo: "/pages/collab-prizes.webp",
        alt: "A player receives an award and a partner prize box at the SZN 6 presentation",
      },
      {
        title: "Branding opportunities",
        body: "Put your name on the night, on site and online. Your name can sit beside ours on the event poster and the announcement posts.",
        photo: "/pages/collab-products.webp",
        alt: "NMX whey protein, Iodex sprays and Hype Bam cans on a table at 4 x 4 Series SZN 5; photograph by Ashan Senevirathne for ThePapare",
      },
    ],
  },

  // ==========================================================================
  // SESSIONS - the nights that come round every week.
  //
  // This is the top half of the events page (/events.html). One block per
  // night. Every field except `day` can stay "TODO" and that line is simply
  // left out.
  //
  //   day     which night it is - "Thursday", "Sunday". A block with no day is
  //           skipped entirely.
  //   name    what the night is called, if it has a name of its own.
  //   time    when it starts and ends, written however you say it out loud -
  //           "8pm - 10pm", "20:00 till late".
  //   venue   where it is played.
  //   format  what it actually is - "4 v 4, rolling subs", "open run".
  //   price   what it costs a player. Write "Free" if it is free. Leave "TODO"
  //           and the line is left out, which is NOT the same as free.
  //   note    anything else a player needs to know before turning up.
  //
  // A BLOCK WITH ONLY A DAY IN IT IS NOT SHOWN. "Thursday" on its own tells a
  // player nothing, so a night needs at least one real detail before it goes
  // on the page. Fill in one field and it appears.
  // ==========================================================================
  // The invented 2026-09-07 Thursday/Sunday blocks were reset to TODO on
  // 2026-09-22. Later that day the owner confirmed Sunday is real: evenings,
  // 7-10pm. On 2026-10-07 the owner confirmed Club Fusion, Borella. Format and price to follow from the
  // owner. Thursday is not a session; its block stays TODO so it never renders.
  sessions: [
    {
      day: "Thursday",
      name: "TODO",
      time: "TODO",
      venue: "TODO",
      format: "TODO",
      price: "TODO",
      note: "TODO",
    },
    {
      day: "Sunday",
      name: "TODO",
      time: "7 pm to 10 pm",
      venue: "Club Fusion, Borella",
      format: "TODO",
      price: "TODO",
      note: "TODO",
    },
  ],

  // ==========================================================================
  // STATS - the four big numbers on the home page.
  //
  //   figure  the number exactly as it should print, "3.4M+" and all. The
  //           site never rounds it or works it out from anything else.
  //   label   what the number counts.
  //   asOf    the day the number was true. Change it when you change the
  //           figure, so nobody reads an old count as today's.
  //
  // A row with no figure or no label is left off the page.
  //
  // The FIRST row is printed as the one oversized number; the others stack
  // beside it. To make a different number the big one, move its row to the top.
  //
  // "Events" here means every night Frontier has ever hosted. It is NOT the
  // EVENTS list further down, which is only the dated ones still to come.
  // ==========================================================================
  // Source: the owner, in session on 2026-09-18.
  stats: [
    { figure: "3.4M+", label: "Social media views", asOf: "2026-09-18" },
    { figure: "50+", label: "Partners", asOf: "2026-09-18" },
    { figure: "400+", label: "In the community", asOf: "2026-09-18" },
    { figure: "15+", label: "Events", asOf: "2026-09-18" },
  ],

  // ==========================================================================
  // EVENTS - the one-off nights that have a date on them.
  //
  // The bottom half of the events page. Seasons, tournaments, watch-alongs -
  // anything with a date that has not happened yet.
  //
  //   name    what it is called. An event with no name is skipped.
  //   date    when it is, written however you want it to read - "Sat 20 Sep",
  //           "20 September 2026". Nothing works it out for you, so write the
  //           year if the year matters.
  //   venue   where it is.
  //   note    one line about it.
  //   url     a link to the post or the sign-up, if there is one. Leave "TODO"
  //           and the row is plain text rather than a link to nowhere.
  //
  // THIS LIST SHIPS EMPTY. With nothing in it the "What's coming up" section is
  // not on the page at all, and the weekly nights above carry it on their own.
  //
  // TAKE PAST EVENTS OUT. Nothing removes them for you - an event with a date
  // that has been and gone stays on the page until you delete its block.
  // ==========================================================================
  events: [
    // { name: "TODO", date: "TODO", venue: "TODO", note: "TODO", url: "TODO" },
  ],
};
