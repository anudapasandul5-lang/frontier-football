
## Agent A (hero, type, grid, events, ending)
Files: `components/acts/Hero.tsx`, `components/acts/Competitions.tsx`, `components/acts/Closing.tsx`, `components/acts/Partners.tsx`, `app/globals.css` (new `--text-display-hero` token; `.comp` rules only; no `.moment-*`).
- Hero (#2): H1 "Football lives here." at new `text-display-hero` (11vw, max 160px*0.9), largest type on page; new support line; copy and both actions grouped bottom left on the shared `px-[clamp(1rem,2.5vw,3rem)]` edge. Kept label, AI-concept note, hrefs, owner comment. Existing tokens untouched.
- Grid (#4): Hero, Partners, Closing use the shared edge instead of `.frame`.
- Events (#6, #7): "See all events" button to /events; each row name is a real link to /events (stretched), so keyboard focus swaps the stage photo (`:focus-within`) and the tabindex stops that did nothing are gone. Stage swap only at pointer + md; touch screens and phones show each row's own whole photo. Photos stay object-contain with credit.
- Closing (#15): now ends on "Contact" -> /contact (route exists).
Checked: typecheck and npm test pass (226); shoot.py at 1440 and 400, no overflow, no broken images, no console errors; viewed hero 1440/400 and Events 1440. Not checked: touch emulation at 768, keyboard walk of Events, Closing/Partners screenshots, build, 1024/768 hero wraps, real-GPU arena.
Requests for B: none.

## Agent B: photos, merge, motion (2026-11-27)
Files: `components/acts/WhoWeAre.tsx` (rewritten: whole photos, own text column, league line + team photo with "Photo: ThePapare"; #1, #3, merge), `components/acts/CommunityTeaser.tsx` (deleted, nothing else imported it), `app/page.tsx` (teaser removed), `components/acts/Moment.tsx` (overlay bg-ink/55 to /35, reduced-motion wrapped layout; #3, #10), `components/motion/MomentMotionRuntime.tsx` (pin +=300% to +=180%, phone 140% kept, timeline 4.2 to 2.9 units, fold starts at 0, strip and words end together at 2.3, scrub 0.6 to 0.3; #5), `components/motion/SmoothScroll.tsx` (lerp 0.075 to 0.09). `lib/home-photos.ts`, `CanvasBlend.tsx`, globals.css: no change needed (no `.moment-*` rules exist; reduced motion done with Tailwind variants; all sections share canvas-night so blend colours still match).
Checked: typecheck and 226 tests pass; shoot.py after-b at 1440 and 400, motion and reduced; overlay contrast measured on photo pixels (middle band, 75th percentile): yellow line >= 3.3:1 at /35 on the brightest photo (large text needs 3:1). 95th-percentile bright spots dip below 3:1 on dusk, goal and kick, also at the old /55.
Not checked: real-wheel feel of the shorter pin; tablet widths 768/1024 by eye; the heading reveal in screenshots was mid-animation.

## Taste pass (2026-11-27)
Files:
- `components/acts/WhoWeAre.tsx`: community intro only; photo about 60% of width on md+ (grid 2fr/3fr), `max-h-[85svh]`, still object-contain; league block removed; bottom padding cut so phone gap shrinks (items 1, 2, 4).
- `components/acts/Closing.tsx`: now Sunday League block (copy unchanged, team photo whole, "Photo: ThePapare") with "Play with us" (/community#sunday-league) and "Get in touch" (/contact) (item 4). Heading id is `closing-heading`.
- `components/acts/Hero.tsx`: soft radial ink backing behind the copy block (no blur) plus a text-shadow on the support line (item 3).
- `components/acts/Partners.tsx`: bone tile removed; colour logos in colour on black; marks with mean opaque luminance below 0.25 get `brightness(0) invert(1)` (item 5).
- `lib/logo-luminance.ts` and `lib/logo-luminance.test.ts`: threshold helper and 4 tests.
Footer (item 6): not changed. Inner pages mix edges: hero bands at x=36, body copy and footer at x=167 (contact, collaborate at 1440), so the footer already matches the body frame. Aligning it to 36 would break that.
768 gap: the black gap between the photo and the Moment heading is mostly Moment's own spacing (about 310px at 768, 120px at 1440), not Who We Are padding; I did not touch Moment. Still large at 768.
Checks: typecheck exit 0; npm test exit 0 (230 tests); npm run build exit code in build-taste.log; home shots 1440/1024/768/400 motion + reduced, wait 2200ms: 0 errors, 0 overflow, 0 broken (`shoot-taste-home.json`); collaborate and contact at 1440 and 400, 0 errors (`shoot-taste-inner.json`). Looked at hero 1440/1024, Who We Are 1440/768/400, Partners 1440, Closing 1440/400, inner footers.
Not checked: Moment/echo shots after the change by eye at 1024; Partners logos at 400; hover and focus on Closing buttons; real-GPU arena; yellow line contrast on hero backing.
Logo files with baked-in backgrounds (not hacked): in use, `main-sports-bar-cutout.png` (opaque navy 32,34,59 in the top corners; looked clean in the 1440 shot, so likely a shape only, verify), `athlete-360.png` and `nmx.png` (partly opaque bottom-left pixels, likely part of the mark). The non-cutout originals `iodex.webp`, `pixels-n-pints.webp`, `reignite.webp`, `seixed.webp`, `the-vibe.webp` have solid backgrounds but are not used on Home (cutouts are). No clear box seen in the Home shot. Dark marks (e.g. Pixels N Pints) stay dim by design.
