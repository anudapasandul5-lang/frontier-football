# VERIFY, home refinement, 2026-11-27 (verifier)

Evidence root: this folder. Dev server on :3000 was left running.

## Fixed (1)
1. `app/globals.css:615` `.community-mark` floor `3.5rem` to `2.5rem`. Why: at 400px "Sunday League." was 50.4px, bigger than the hero H1 (43.2px), breaking "hero headline is the biggest text". Class is used only in `components/acts/WhoWeAre.tsx`. Now 36px at 400; unchanged at 768+ (7vw already above floor). Re-shot: `after-fix/home-400/02.png`, no errors/overflow. Also added `SHOOT_WAIT` (ms after each scroll, default 900) to `scripts/shoot.py`.

## Passed
- typecheck exit 0; `npm test` exit 0 (15 files, 226 tests); `npm run build` exit 0 (log `build.log`). Build ran with dev server alive: Next 16 dev writes to `.next/dev`, no clash.
- Home shots 1440/1024/768/400, motion + reduced, wait 2200ms: 0 console errors, 0 overflow, 0 broken images (`shoot-home.json`, `after/`). "clipped" list holds only split-reveal word spans, stretched event links and sr-only text (false positives).
- Hero: H1 142px at 1440, 101 at 1024, 76 at 768; wraps in 2 lines at all widths; copy and both buttons grouped bottom left, same x as H1 (`after/home-*/00.png`).
- Arena visible at all 4 widths; "Arena backdrop: AI concept" note present.
- Who We Are: photos whole (object-contain), text in own column at 1440/1024/768, photo first then text at 400; no text over players; team photo credited "Photo: ThePapare"; league line says "planned for later" (not open).
- One left edge (heading x): 1440 = 36, 1024 = 25.6, 768 = 19.2, 400 = 16 for H1, Who We Are, Milestones, Events, Partners, buttons (`meas.py` output in transcript). Exception below.
- Menu by keyboard: opens, Tab cycles inside dialog (Home...Contact, Instagram, logo, Close, back to Home), Escape closes, focus returns to Menu button (`inter/result.json`).
- Links: /community, /collaborate, /events, /contact, /who-we-are, /gallery all 200; Instagram and TikTok URLs 200; `/community#sunday-league` anchor exists (`app/community/page.tsx:61`); mailto present.
- Events: 5 row links to /events, "See all events" present. Stage photo swaps on keyboard focus (figure opacity moves 1,0,0,0,0 to 0,0,0,0,1 per row; `inter/stage-focus-*.png`). Focus ring 2px solid white.
- Touch emulation 768 (hover:none): each of 5 rows shows its own photo 706x529, object-contain (`inter/touch768-events-*.png`).
- Reduced motion: all 5 Moment photos present, whole (contain, natural ratio 1.5), both lines present; 1440 still shows 4-up grid + 5th photo (`after/home-1440-still/03-04.png`).
- Real scroll (`watch.py home`, headed, wheel): exit 0, "walked 2 views, no console errors". Pin length: Moment stage pinned ~1496px at 1440x900 (code: +=180% = 1620) and ~1048px at 400x860 (code 140% = 1204); measured at 120px wheel steps. Largest per-step scroll jump 173-175px (no jumps).
- Inner pages events, community, collaborate, contact, who-we-are at 1440 and 400, motion + reduced: 0 errors, 0 overflow, 0 broken (`shoot-inner.json`, `inner/`). Eyeballed events 1440 and community 400: no regression.
- Closing ends on CONTACT to /contact; Partners has "Partner with us".

## Failed / open (not fixed, design calls)
1. Milestone numerals (158px at 1440, 65px at 400) are larger than the hero H1 (142 / 43). They are numbers in the kept Milestones section, so I left them; H1 is the largest heading only.
2. Yellow Moment line contrast: B's measure stands (>=3:1 at 75th percentile on the brightest photo at overlay /35; 95th-percentile bright spots dip below 3:1 on dusk, goal, kick, also at old /55). I did not measure again or redesign. Looks readable in `after/home-1440/04.png`.
3. At 1024 the arena's pitch rings cross the hero support line; readable but busy (`after/home-1024/00.png`).
4. At 768 about 350px of empty black sits between the Sunday League block and the Moment heading (`after/home-768/02.png`).
5. Footer content starts at x=166 while Contact heading and all acts start at x=36 (`after/home-1440-still/08.png`). Footer not in the plan's change list; left alone.
6. Milestones paragraph has the decorative pitch line passing through the text at 1440 and 400 (`after/home-1440-still/04.png`); looks pre-existing.

## Not run
- Subjective "dead waiting" or pin feel by eye (headed run produced no human viewing; only numbers above).
- Pixel-level contrast re-measure of the yellow line.
- Real-GPU arena (software WebGL used; `arena_ready` reports "no" in shoot).
- Before/after of inner pages (no before shots exist; checked for errors and by eye only).
- Touch emulation at other widths; external links beyond HTTP 200 check.

## Compare pairs
`compare/hero-1440-*.png`, `hero-400-*`, `whoweare-1440-*`, `whoweare-400-*` (400 after = `after-fix`).
