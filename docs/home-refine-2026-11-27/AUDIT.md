# Home audit, 2026-11-27 (before any change)

Method: Playwright headless Chromium (SwiftShader software GL) against `npm run dev` on :3000. Widths 1440, 1024, 768, 400 (heights 900/860). Raw data: `before/audit-raw.json`, `audit2-raw.json`, `audit3-raw.json`, `shoot-report.json`. Screenshots: `before/home-<width>/NN.png` (motion) and `home-<width>-still/` (reduced motion). Backup of the app: `..\frontier-football-main-backup-2026-11-27-prerefine` (8674 files, node_modules and .next excluded). Only app source untouched; `scripts/shoot.py` gained a `SHOOT_SIZES` option (default unchanged).
Labels: Checked = measured here. Likely = inferred from code and one measurement. Guess = not verified.

## A. Observed problems, ranked

### High
1. **Phone crops two photos, against the never-crop rule (Checked).** At 400x860 `WhoWeAre` and `CommunityTeaser` use `object-cover` on a landscape photo in a full-height box, so only about a third of the photo width shows. Who We Are shows the two players and the ball but cuts the scene to a tall slice; the team photo shows 2 of 7 players, cut at the shoulders, with the ThePapare watermark sliced off. Code: `WhoWeAre.tsx:36`, `CommunityTeaser.tsx:29`. Screens: `before/home-400/01.png`, `home-400/08.png`. On desktop the team photo is also cover-cropped (1280x853 file in a 1440x900 box: upscaled 1.125x, a little cropped top and bottom).
2. **Hero headline is the smallest heading on the page (Checked).** H1 is `text-display-m` = 48px at 1440, 39 at 1024, 34 at 768, 26 at 400. Who We Are H2 is 73/52/39/32, Moment 91/65/48/37, Milestones and Events 108/83/62/43. The first thing read is the quietest. `Hero.tsx:47`, `globals.css:12`. The H1 sits bottom left at x=167 with the actions far right, and the middle of the hero is empty dark (`before/home-1440/00.png`).
3. **Text sits on top of subjects (Checked, screens).** Phone Who We Are: headline and paragraph cross the lead player's torso and arm (`home-400/01.png`). Phone and desktop Sunday League: headline, paragraph and button sit on the left players' bodies under an 85%-to-5% night gradient plus mask (`home-1440/08.png`, `home-400/08.png`). `CommunityTeaser.tsx:31` (gradient), `WhoWeAre.tsx:38` (gradient). Moment puts the headline on photos dimmed by `bg-ink/55` (`Moment.tsx:62`), so the photos the owner wants "full colour" are shown at about 45%.
4. **Two content grids (Checked).** Heading left edges at 1440: Who We Are 36, Milestones 36, Events 36, Sunday League 33, but Hero H1 167 and Partners 132 (`.frame`, max-width centred). At 1024 and 400 they converge (32/16), so the misalignment only exists on wide screens. Nav logo is at x=32. Files: `Hero.tsx:44`, `Partners.tsx:38,63`, vs `px-[clamp(1rem,2.5vw,3rem)]` in the other acts.
5. **Moment pin is long for what it shows (Checked).** Pin distance 2700px = 3.0 viewports at 1440 and 1024 (spacer 3600, stage 900, `+=300%`, `MomentMotionRuntime.tsx:47`); 1260px = 1.4 vp at 768 (`+=140%`); 1204px = 1.4 vp at 400. Sampled each ~90px at 1440: nothing but a barely-moving echo fold for the first ~260px (0.3 vp); the fold finishes at ~700; photos fade in 700-1160; strip slides 1160-2330; last words land ~1790; photos fade out 2330-2700. So there is no fully empty stretch, but two short lines are held for 3 screens, and the strip slides for 1.3 vp with words already finished. Plus `scrub: 0.6` and Lenis `lerp 0.075` add lag.

### Medium
6. **Events act has no way on (Checked).** `Competitions.tsx` has no link at all (grep: no `<a>`). The 5 rows are `li tabindex=0` with no role or action, so keyboard users tab through 5 stops that do nothing. The dated Events table does not render (`Events.tsx:12`, `#events` absent; no named upcoming event in `content.js`). So "Events." on Home is a list of past formats with no "see events" button; only the menu reaches `/events`.
7. **Desktop-width touch devices lose 4 of 5 event photos (Likely).** The stage swap only exists under `@media (hover: hover)` (`globals.css:623`). From 768px the stage replaces the per-row photos (`md:hidden` on rows), so an iPad-size touch screen sees only Ground Zero's photo and no hover. I did not test with real touch emulation at 768. Per-row photos show only below md.
8. **Photo sharpness at DPR 2 (Checked, mostly physical limits).** File px vs rendered px x DPR at 1440@2: Moment photos 0.47-0.59 (1280-1600px files shown 1351 wide), Who We Are 0.52, community team 0.44, arena poster 0.50. At 1440@1: moment dusk/goal/kick 0.95, community team 0.89 (upscaled). Phones are fine (800 and 1200 variants chosen by srcset; 400@2 and 400@3 files cover the size). Division 0 file 1024x1536 at 0.79 (1440@2). Fixing needs larger originals, not code.
9. **Home hero wording vs league state (Checked).** Source of truth: `content.js:749-780` and `app/community/page.tsx:97-98`: the league is "planned, not open"; its buttons are WhatsApp enquiries, "not a registration". "Play with us" (`Hero.tsx:58`) goes to `/community#sunday-league`, which says "Planned · not open yet". Home itself never says "open for registration" (teaser copy is honest). Risk is only that "Play with us" reads as "join now"; target copy mentions the plan, and Hero comment `Hero.tsx:56-57` records the owner decision.
10. **Reduced motion shows only one Moment photo (Checked).** With reduce, `.moment-strip` stays at `left 0`, so only the first photo (celebration) is on screen; the main photo starts at x=1355 (1440) or 404 (400) and the other four are off screen under `overflow-hidden`. Photo opacity 1, label opacity 1, no pin, Lenis off, no hidden text found (`hiddenText: []`). Complete but loses 4 of 5 photos. Probably intended ("still poster"), noted for the owner.
11. **Phone Home length (Checked).** 9132px = 10.6 screens at 400; 10481px = 11.6 screens at 1440. Competitions alone is 2.75 screens on phone (5 stacked rows with a photo each).

### Low
12. **CLS reads 1.0 in some runs (Checked number, Likely cause).** `layout-shift` entries (value 1, 0.99) name `.moment-stage` going from a 0x0 rect to full size when `MomentMotionRuntime` loads and GSAP re-parents the stage into `.pin-spacer`. Other runs (1440@2) gave 0 total. Probably a re-parenting artefact rather than a visible jump; I did not record a video to confirm. Small extra shifts (~0.001) come from right-aligned count-up figures changing width (`CountUpFigure`).
13. **Hero arena ball not seen in screenshots (Guess).** Canvas is 1440x900 and the poster fades to opacity 0, so WebGL did draw, but the 3D ball did not appear in my frames. SwiftShader runs at about 2 fps and had long tasks of 5136, 412, 113ms, so this says nothing about real GPUs. Check on a real GPU by eye.
14. **Wraps (Checked, fine).** H1 is "Football, / community and / culture." at every width. Who We Are 3 lines at every width, Moment 2 lines (3 at 400). No orphans, no sideways overflow at any width (scrollWidth = innerWidth). `shoot.py` "clipped" list flags only split-reveal headings (mask wrappers) and the skip link; not real clipping.
15. **Closing ends on "Who We Are".** `Closing.tsx:12` repeats the menu item and the section the reader just passed, instead of Contact or WhatsApp. Partners has its own "Partner with us" (`Partners.tsx:64`); footer has icons and email.
16. **Provenance question (Guess).** Two photos are filed in `lib/home-photos.ts` as `Midnight Futsal Under Floodlights.png` (Moment main photo) and, in the same file, `Cinematic Gaming Lounge Focus.png` (Division 0). Names look like generated images. I found no vault note either way; the owner should confirm they are real before the "real people" focus.

Passed (Checked): nav and menu work by keyboard (Tab to Menu, Enter opens, focus lands on Close, Tab cycles inside, Escape closes, focus returns to the Menu button); skip link first; both hero buttons 48px tall (127x48, 130x48), no touch target under 44px at 400; focus rings are 2px solid and change colour per section; both hero hrefs return 200; no failed network requests; console only shows SwiftShader "GPU stall" warnings; no sideways overflow.

## B. Aesthetic suggestions (taste, not defects)
- Make the H1 the largest type on the hero and put it where the arena leaves room; candidate copy from the brief: "Football lives here." plus "Tournaments, watch parties and football culture in Colombo."
- Move the real-people photo directly after the arena and place copy beside, not over, the players: text in the dark column on desktop, below the photo on phone.
- One grid: pick the 36px full-width margin for hero, partners and closing too, or a single centred max-width everywhere.
- Fold Who We Are and the Sunday League teaser if both keep the same footballers-with-text-on-photo shape; the teaser's only unique content is the "planned league, message us" line.
- Cut Moment's pin on desktop to roughly 1.5-2 viewports; the strip could start earlier.
- Give Events a "See all events" button and make rows real links.

## C. Facts

**Hero** (`Hero.tsx`): label "00 · Home"; H1 "Football, community and culture." (last word yellow); line "Tournaments, watch parties and the culture around the game. Colombo, since 2024."; note "Arena backdrop: AI concept" (kept). Actions: "Play with us" -> `/community#sunday-league` (yellow, primary); "Collaborate" -> `/collaborate` (outline). Hero is `min-h-svh`. Arena: `HeroArena` loads three.js after paint, poster `/brand/arena-poster-desktop.webp` 1440x900 or `-phone.webp` 400x860.

**Section order and heights** (1440x900, in viewports; page 10481px): Hero 1.0, Who We Are 1.0, Moment 4.0 (incl. pin spacer), Milestones 2.53, Events list (Competitions) 1.02, Sunday League teaser 1.0, Partners 0.73, Closing 0.21, Footer 0.15. Dated Events table: not rendered. Same order at 400 with Milestones 1.32, Events list 2.75, footer 0.32 (page 9132px). Pins: only Moment (ScrollTrigger pin). Milestones has a CSS sticky WebGL court layer, no pin. `app/page.tsx:26-41`.
Milestones stats: Social media views 3.4M+, Partners 50+, In the community 400+, Events 15+.
Partners: 30 logos in a marquee, then "Partner with us" -> `/collaborate`. Footer: yellow lockup, Instagram and TikTok icons, email, copyright.

**Pin distances:** 1440 and 1024: 2700px (3.0 vp). 768: 1260px (1.4 vp). 400: 1204px (1.4 vp). Timeline length 4.2 units (`MomentMotionRuntime.tsx:45-61`).

**Photos per section** (file size; srcset adds -800 and -1200 variants for phones):
- Hero: arena poster 1440x900 / 400x860 (fallback behind the canvas).
- Who We Are: `/home/who-we-are-night.webp` 1336x935 (rendered 1286x900 at md and up, cover-cropped on phone).
- Moment strip (order): `moment-celebration` 1600x1066, `moment-crowd` 1536x1024 (main), `moment-dusk` 1280x853, `moment-goal` 1280x853, `moment-kick` 1280x853. Contain at full stage height; `markerPhotos` is not used on Home.
- Events: `champions/ground-zero` 1280x853 (credit "Photo: ThePapare" in stage), `champions/turf-wars` 1600x1200, `pages/competition-4x4` 1600x1200, `champions/wa-final-esp-arg` 1600x1067, `pages/division-0-lounge` 1024x1536. All object-contain.
- Sunday League teaser: `/home/community-team.webp` 1280x853 (cover; stand-in per code comment; ThePapare watermark visible, no credit line).
- Partners: 30 logos on bone tiles.
- No image file is used twice on Home. Menu dialog preloads 7 hero photos lazily (not counted).

## D. Not checked
- Real-GPU arena frame rate, the ball's look and arena long tasks (headless SwiftShader only).
- Real touch behaviour at 768 (tablet hover gap is inferred from CSS).
- Real-wheel feel of Lenis plus pin (I scrolled by `scrollTo` and mouse wheel steps, not by eye); `watch.py` not run.
- A video of the CLS jump; screen-reader output; contrast ratios of the hero text on the poster; Safari and Firefox.
- Production build (`npm run build`), `npm test`, `npm run typecheck`.
- First-visit Intro overlay timing; the other pages (Community, Collaborate) beyond status 200.
- The dev indicator ("Compiling" / N badge) shows in screenshots only because this is `next dev`.
