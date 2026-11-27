# Plan (orchestrator), 2026-11-27

Inputs: BRIEF.md, AUDIT.md (problem numbers below refer to AUDIT section A).

## Owner answers (2026-11-27)
- "Midnight Futsal Under Floodlights" (Moment main) and "Cinematic Gaming Lounge Focus" (Division 0) are REAL photos. Keep both.
- ThePapare-watermarked team photo: keep whole, add credit "Photo: ThePapare" (same style as the Events stage credit).
- Merge the Sunday League teaser (CommunityTeaser) into Who We Are. Keep its honest "planned, not open" line and its action. Remove the teaser section from Home.

## Final Home order
Hero, Who We Are (community intro + league line), Moment (echo), Milestones, Events (Competitions), Partners, Closing, Footer.

## Split: two build agents, disjoint files

### Agent A: hero, type, grid, events, ending
Owns: `components/acts/Hero.tsx`, `components/motion/HeroArena.tsx` (read-mostly), `app/globals.css` (except the `.moment-*` rules), text primitives, `Partners.tsx`, `Closing.tsx`, `Competitions.tsx`, `Events.tsx`, `Numbers.tsx` (alignment only).
1. Hero (#2): H1 "Football lives here." becomes the largest type on the page. Supporting line: "Tournaments, watch parties and football culture in Colombo, since 2024." Keep label and the "Arena backdrop: AI concept" note. Copy and both actions grouped bottom left on the shared grid; arena stays visible above/behind. "Play with us" yellow primary, "Collaborate" outline secondary. Keep the `/community#sunday-league` href and the owner-decision comment.
2. Type (#2, brief 2): add a hero tier rather than changing existing tokens that inner pages use. Grep every token use before changing one. One section-heading tier for Home acts; sentence case for long lines.
3. Grid (#4): hero, Partners and Closing use the same `px-[clamp(1rem,2.5vw,3rem)]` edge as other acts at every width.
4. Events (#6, #7): add a "See all events" link to `/events`. Rows: the stage photo must also change on focus and on tap/click, not only on `(hover: hover)`; drop `tabindex` where a row has no action, or give it a real one. Keep whole photos, object-contain, and the credit.
5. Closing (#15): end on Contact (`/contact`) instead of Who We Are. Check the route exists.

### Agent B: photos, merge, motion
Owns: `components/acts/WhoWeAre.tsx`, `components/acts/CommunityTeaser.tsx`, `app/page.tsx`, `lib/home-photos.ts`, `components/acts/Moment.tsx`, `components/motion/MomentMotionRuntime.tsx`, `SmoothScroll.tsx`, `CanvasBlend.tsx`, and only the `.moment-*` rules in `app/globals.css`.
1. Who We Are (#1, #3): every photo whole at every width (object-contain, no cover). Text never over players: desktop text in its own column beside the photo; phone photo first, text below. Remove gradients that sit over subjects. Size the frame to the photo ratio so there is no dead box.
2. Merge (owner): bring the teaser's league line and its action into Who We Are, plus the team photo whole with "Photo: ThePapare". Remove `<CommunityTeaser />` from `app/page.tsx`; delete the component file only if nothing else imports it. CanvasBlend section colours must still match the new order.
3. Moment (#3, #5, #10): keep echo styling exactly. Desktop pin from `+=300%` to about `+=180%`; phones stay near 140%. Start the fold sooner (no ~0.3 vp idle start); words and strip finish together, then a short hold. Lighten `bg-ink/55` to the lowest value that keeps the text at AA on the photos (measure). Reduced motion must show all 5 photos whole (for example a wrapped row), with both lines readable.
4. Check Lenis `lerp` and `scrub` lag against the new pin; keep normal scrolling.

## Taste pass (owner approved "do the pass", 2026-11-27), after VERIFY.md
Evidence: `compare-now/desktop.jpg`, `compare-now/phone.jpg`.
1. Who We Are desktop (md and up): the night photo is too small in its column with empty black around it. Make the photo the dominant element: about 60% of the content width, sized to its own ratio and as tall as the viewport allows (about 85svh), still whole (object-contain, no crop, no fade, no blur). Text column beside it, vertically centred. Team photo + league block keeps its own row; check its scale matches.
2. Phone gaps: remove the dead black between the Who We Are text and the team photo, and between the league button and the Moment (echo) section. Keep section rhythm consistent with other acts.
3. Hero support line at 1440/1024: it sits over bright arena rings. Improve legibility without hiding the arena: a soft local dark backing behind the copy block only (radial or linear ink gradient, no blur, no box) or a subtle text-shadow. Arena must stay visible.
4. Owner: move the league to Closing. Take the Sunday League block (copy, its button, the team photo whole with "Photo: ThePapare") out of `WhoWeAre.tsx` and into `Closing.tsx`. Closing then ends on a choice: "Play with us" (league, planned, honest copy unchanged) and "Get in touch" (`/contact`). Who We Are keeps only the community intro. Final order: Hero, Who We Are, Moment, Milestones, Events, Partners, Closing (league + contact), Footer. Item 2's Who We Are gap fix then applies to the new shape.
5. Owner: partner logos must have no border/tile. Remove the `rounded-2xl bg-bone px-6 py-3` tile in `Partners.tsx:51`. Keep colour logos in colour on black (owner 2026-11-26: "coloured partner marks on black"). Only logos too dark to read on #0a0a0a get turned white: at build time, next to `logoHeight`, measure mean luminance of opaque pixels with the same image library it already uses, and apply `brightness(0) invert(1)` only below a threshold. Logo files with a baked-in white or solid background will show as a box: list them in CHANGES.md instead of hacking them. Keep equal visual weight (heights map). Add a small unit test for the luminance threshold helper.
6. From VERIFY.md: footer content starts at x=166 vs acts at x=36. Footer is shared by every page: align it to the act edge only if inner pages' content also sits on that edge (measure 2 inner pages); otherwise leave and report. Also confirm the 768 gap (~350px) is gone after item 4.
Do not touch anything else. Re-shoot home at 1440, 1024, 768, 400 (motion + reduced) into `after/` (overwrite), and look at each.

## Rules for both
- Read BRIEF.md hard rules. Read Next docs before Next API use. No new dependencies.
- Do not touch the other agent's files. If you need a change there, write it under "Requests" in CHANGES.md.
- After your edits: `npm run typecheck` and `npm test` must pass. Take your own quick shots with shoot.py (`SHOOT_OUT=.../after-a` or `/after-b`) at 1440 and 400 and look at them.
- Append your section to CHANGES.md: files changed, why (problem number), what you checked, what you did not check.
