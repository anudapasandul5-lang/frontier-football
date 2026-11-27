# Home refinement, 2026-11-27: shared brief for every agent

Read this whole file first. It is the single source of truth for this job. Write your results into this folder, not into chat.

## Target
- App: `C:\Users\anuda\Desktop\Work\ff\frontier-football-main` (Next 16, React 19, Tailwind 4, no git). Preview: http://localhost:3000/ (`npm run dev`).
- NOT the parent `ff` folder (separate Astro app) and NOT the `-backup-*` folders.
- Read `AGENTS.md` (Next 16 differs from training data; read `node_modules/next/dist/docs/` before using Next APIs), `DESIGN.md`, and the Decisions section of `C:\Users\anuda\Desktop\Claude Brain\Projects\Frontier Football\STATUS.md`.
- Owner taste lessons: search `C:\Users\anuda\Desktop\Claude Brain\Projects\Frontier Football\lessons.md` for "photo", "crop", "blur", "template". Hard rules below summarise them.

## Hard rules (owner)
- Never crop a photo: whole photo, original quality, `object-fit: contain` on black. No blur, mirror or fake extension. No grey side bars.
- Full colour photos only. Do not invent imagery, remove watermarks, or swap photos without a permission check.
- Keep: night-arena hero on Home, black/white/yellow, Milestones section and concept, echo styling in the talent (Moment) act, verified facts/credits/links, the "Arena backdrop: AI concept" note.
- Sunday League must not read as open for registration unless verified in the code/content.
- No new dependencies without concrete need. No major new visual effect. Do not deploy, commit or push.
- Shared CSS (`app/globals.css`, primitives) changes must not break inner pages.

## Owner's goal (verbatim summary)
Make the homepage grab attention while feeling clean, confident and tasteful. Improve hierarchy, photography, spacing, scroll pacing and clarity. Keep the brand's energy.
1. Hero: headline is the clearest reading point; arena, copy and actions balanced; one short headline + one concrete sentence (candidates: "Football lives here." / "Tournaments, watch parties and football culture in Colombo."); "Play with us" primary, "Collaborate" secondary. Files: `components/acts/Hero.tsx`, `components/motion/HeroArena.tsx`.
2. Type and alignment: big capitals only for short statements; sentence-case body; clear hero / section heading / body scale; one content grid; fix awkward wraps at 1440, 1024, 768, 400. Files: `app/globals.css`, primitives.
3. Photography: real people right after the arena, strongest existing photo, faces/ball readable, fewer overlays over subjects. Files: `components/acts/WhoWeAre.tsx`, `lib/home-photos.ts`.
4. Motion: echo act stays the signature; quieter motion around it; pin length proportionate; no dead waiting; reduced motion complete. Files: `Moment.tsx`, `MomentMotionRuntime.tsx`, `SmoothScroll.tsx`, `CanvasBlend.tsx`, reveal code.
5. Structure (`app/page.tsx`): Hero, Community intro, Echo, Milestones, Events, Community participation (only if distinct), Partners, Contact. Check WhoWeAre vs CommunityTeaser overlap; merge only if nothing unique is lost. Events easy to scan; hover-only info must also work by keyboard/touch. Partners, Closing, Footer end on a clear action.

## Tools (reuse, do not write one-off scripts)
- Screenshots: `C:\Users\anuda\Desktop\Work\ff\scripts\shoot.py` with `SHOOT_BASE=http://localhost:3000` and `SHOOT_OUT=<this folder>/before` or `/after`. Run: `uv run --no-project --with playwright python -I <path>/shoot.py home`. It reports console errors, overflow and broken images at 1440 and 400, motion and reduced.
- Real-scroll walk: `C:\Users\anuda\Desktop\Work\ff\scripts\watch.py` (visible window, mouse wheel).
- If a tool needs a new width or check, add an env option to that script instead of copying it.
- Checks: `npm run typecheck`, `npm test`, `npm run build`.

## Files in this folder
- `BRIEF.md` this file.
- `AUDIT.md` ranked observed problems + aesthetic suggestions (audit agent).
- `PLAN.md` the change list chosen by the orchestrator.
- `CHANGES.md` what each build agent changed, file by file, and what it checked.
- `VERIFY.md` final checks: passed / not run / failed, with evidence paths.
- `before/`, `after/` screenshots.
