"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useGSAP } from "@gsap/react";
import { marqueePhotos, markerPhotos, statementPhoto, type HomePhoto } from "@/lib/home-photos";


gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, useGSAP);

/* Lab only (2026-11-27): ten scroll-motion variations of the Home "Talent was
   never missing" act, for the owner to pick from. Same copy, same photos,
   brand kit v3 colours. Photos are always whole (object-contain on black):
   Frontier rule, no crops. Reduced motion shows the finished still frame. */


const night = [statementPhoto, ...marqueePhotos].slice(0, 5);
const wall = [...markerPhotos, ...marqueePhotos].filter((p) => p.id !== statementPhoto.id).slice(0, 8);

function Img({ p, className = "", eager = false }: { p: HomePhoto; className?: string; eager?: boolean }) {
  // inset-0 / object-contain keep the global photo rounding off full frames.
  return <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading={eager ? "eager" : "lazy"} decoding="async" className={`object-contain ${className}`} />;
}

function Words({ text, className = "" }: { text: string; className?: string }) {
  return text.split(" ").map((w, i) => (
    <span key={i} className={`v-word inline-block ${className}`}>
      {w}
      {" "}
    </span>
  ));
}

function Letters({ text }: { text: string }) {
  return text.split("").map((c, i) => (
    <span key={i} className="v-letter inline-block">
      {c === " " ? " " : c}
    </span>
  ));
}

const label = "font-display text-[calc(clamp(1.1rem,2.4vw,2.25rem)*0.77)] leading-none font-bold tracking-[0.04em] text-yellow uppercase";
const head = "font-serif text-[calc(clamp(2.6rem,7vw,6.5rem)*0.7)] leading-[0.92] text-bone uppercase";

// Variant 18's ball: a pentagon patch so the roll reads.
const ballSvg = (
  <svg viewBox="0 0 20 20" className="size-full" aria-hidden="true">
    <circle cx="10" cy="10" r="9.5" fill="#fff" />
    <path d="M10 6 L13.8 8.8 L12.4 13.2 L7.6 13.2 L6.2 8.8 Z" fill="#171717" />
  </svg>
);

function Copy({ split = "words", narrow = false, ball = false, children }: { split?: "words" | "letters" | "none"; narrow?: boolean; ball?: boolean; children?: React.ReactNode }) {
  return (
    <div className={`v-copy pointer-events-none absolute inset-0 z-30 grid place-content-center text-center ${narrow ? "px-4 md:px-[30vw]" : "px-4"}`}>
      <p className={`v-label mb-5 ${label}`}>Built by football. Powered by community.</p>
      <h2 className={head}>
        <span className="v-line1 relative block">
          {ball ? <span className="v-ball absolute -bottom-[0.32em] left-0 block size-[0.28em]">{ballSvg}</span> : null}
          {split === "words" ? <Words text="Talent was never missing." /> : split === "letters" ? <Letters text="Talent was never missing." /> : "Talent was never missing."}
        </span>
        <span className="v-last block text-yellow">The platform was.</span>
      </h2>
      {children}
    </div>
  );
}

function Stage({ v }: { v: number }) {
  const full = "absolute inset-0 size-full";
  switch (v) {
    case 1:
      return (
        <>
          <div className="v-photo absolute inset-0"><Img p={statementPhoto} className={full} eager /></div>
          <span className="absolute inset-0 bg-ink/45" />
          <Copy />
        </>
      );
    case 2:
      return (
        <>
          {night.map((p, i) => (
            <div key={p.id} className="v-cut absolute inset-0" style={{ visibility: i === 0 ? "visible" : "hidden" }}><Img p={p} className={full} /></div>
          ))}
          <span className="absolute inset-0 bg-ink/45" />
          <Copy split="none">
            <p className="v-count mt-8 font-display text-label font-bold tracking-[0.16em] text-bone/70">01 / 05</p>
          </Copy>
        </>
      );
    case 3:
      return (
        <>
          <div className="v-iris absolute inset-0" style={{ clipPath: "circle(100% at 50% 50%)" }}>
            <Img p={statementPhoto} className={full} />
            <span className="absolute inset-0 bg-ink/45" />
          </div>
          <Copy split="none" />
        </>
      );
    case 4:
      return (
        <>
          <div className="v-photo absolute inset-0"><Img p={statementPhoto} className={full} /></div>
          <span className="absolute inset-0 bg-ink/40" />
          <div className="pointer-events-none absolute inset-0 z-30 flex">
            <div className="v-door-l grid flex-1 place-content-center bg-ink pr-[2vw] text-right">
              <p className={`${label} mb-4`}>Built by football.</p>
              <p className={head}>Talent was</p>
            </div>
            <div className="v-door-r grid flex-1 place-content-center bg-ink pl-[2vw] text-left">
              <p className={`${label} mb-4`}>Powered by community.</p>
              <p className={head}>never missing.</p>
            </div>
          </div>
          <p className={`v-last pointer-events-none absolute inset-x-0 bottom-[12vh] z-30 text-center ${head} text-yellow`}>The platform was.</p>
        </>
      );
    case 5:
      return (
        <>
          {night.map((p, i) => (
            <div key={p.id} className="v-card absolute inset-[6vh_6vw] grid place-items-center" style={{ zIndex: i }}>
              <Img p={p} className="max-h-full max-w-full rounded-[var(--radius-photo)]" />
            </div>
          ))}
          <span className="absolute inset-0 z-10 bg-ink/30" />
          <Copy split="none" />
        </>
      );
    case 6:
      return (
        <>
          <div className="v-strip absolute inset-y-[12vh] left-0 flex gap-6 pl-[8vw]">
            {[statementPhoto, ...marqueePhotos].map((p) => (
              <Img key={p.id} p={p} className="h-full w-auto max-w-none rounded-[var(--radius-photo)]" />
            ))}
          </div>
          <span className="absolute inset-0 bg-ink/35" />
          <Copy split="none" />
        </>
      );
    case 7:
      return (
        <>
          <div className="v-photo absolute inset-0 opacity-0"><Img p={statementPhoto} className={full} /></div>
          <span className="absolute inset-0 bg-ink/45" />
          <Copy split="letters" />
        </>
      );
    case 8:
      return (
        <>
          <div className="v-photo absolute inset-0"><Img p={statementPhoto} className={full} /></div>
          <span className="absolute inset-0 bg-ink/45" />
          <p className={`v-last pointer-events-none absolute inset-0 z-20 grid place-content-center text-center ${head} text-yellow`}>The platform was.</p>
          <div className="v-wipe absolute inset-0 z-30 grid place-content-center bg-yellow px-4 text-center" style={{ clipPath: "inset(0 100% 0 0)" }}>
            <p className="mb-5 font-display text-[calc(clamp(1.1rem,2.4vw,2.25rem)*0.77)] leading-none font-bold tracking-[0.04em] text-ink uppercase">Built by football. Powered by community.</p>
            <p className="font-serif text-[calc(clamp(2.6rem,7vw,6.5rem)*0.7)] leading-[0.92] text-ink uppercase">Talent was never missing.</p>
          </div>
        </>
      );
    case 9:
      return (
        <>
          <div className="v-photo absolute inset-0"><Img p={statementPhoto} className={full} /></div>
          <div
            className="v-dark absolute inset-0"
            style={{ background: "radial-gradient(circle 22vmax at var(--lx, 50%) var(--ly, 50%), transparent 0%, rgba(10,10,10,0.35) 55%, rgba(10,10,10,0.96) 100%)" }}
          />
          <Copy split="none" />
        </>
      );
    case 11:
      return (
        <>
          <div className="absolute inset-0"><Img p={statementPhoto} className={full} eager /></div>
          <span className="absolute inset-0 bg-ink/45" />
          {/* Black sheet with TALENT cut out of it; scaling it flies through the letters. */}
          <div className="v-mask absolute inset-0 z-20" aria-hidden="true">
            <svg className="size-full" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
              <mask id="v-mask-11">
                <rect width="1000" height="1000" fill="white" />
                <text x="500" y="500" textAnchor="middle" dominantBaseline="central" className="font-display" fontSize="240" fontWeight="800" fill="black">TALENT</text>
              </mask>
              <rect width="1000" height="1000" fill="#0a0a0a" mask="url(#v-mask-11)" />
            </svg>
          </div>
          <Copy split="none" />
        </>
      );
    case 12:
      return (
        <>
          <div className="absolute inset-0"><Img p={statementPhoto} className={full} eager /></div>
          <span className="absolute inset-0 bg-ink/45" />
          <div className="absolute inset-0 z-20 grid grid-cols-8 grid-rows-5" aria-hidden="true">
            {Array.from({ length: 40 }, (_, i) => (
              // The 1px shadow hides seams between cells.
              <span key={i} className="v-cell bg-night shadow-[0_0_0_1px_#0a0a0a]" />
            ))}
          </div>
          <Copy split="none" />
        </>
      );
    case 13:
      return (
        <>
          <div className="v-photo absolute inset-0"><Img p={statementPhoto} className={full} eager /></div>
          <span className="absolute inset-0 bg-ink/55" />
          <div className="pointer-events-none absolute inset-0 z-30 grid place-content-center px-4 text-center">
            <p className={`v-label mb-6 ${label}`}>Built by football. Powered by community.</p>
            <h2 aria-label="Talent was never missing." className="grid justify-center gap-[0.12em] font-display text-[calc(clamp(1.4rem,4.2vw,4.25rem)*0.86)] leading-none font-bold text-bone uppercase">
              {["Talent was", "never missing."].map((row) => (
                <span key={row} aria-hidden="true" className="flex justify-center gap-[0.08em]">
                  {row.split("").map((c, i) => (
                    <span key={i} data-c={c} className={`grid h-[1.3em] w-[0.95em] place-items-center rounded-[0.12em] ${c === " " ? "" : "v-flap bg-ink/85 shadow-[inset_0_-1px_0_rgba(255,255,255,0.14)]"}`}>
                      {c}
                    </span>
                  ))}
                </span>
              ))}
            </h2>
            <p className={`v-last mt-6 ${head} text-yellow`}>The platform was.</p>
          </div>
        </>
      );
    case 14: {
      const tunnel = [...wall.slice(0, 5), statementPhoto];
      // Offsets grow with depth, so each photo starts near the edge of view and passes beside the camera.
      const side = [[-1, -1], [1, 1], [-1, 1], [1, -1], [-1, -1], [0, 0]];
      const pos = side.map(([sx, sy], i) => ({ x: sx * 20 * (i + 2), y: sy * 11 * (i + 2) }));
      return (
        <>
          <div className="absolute inset-0 [perspective:900px]">
            <div className="v-world absolute inset-0 [transform-style:preserve-3d]">
              {tunnel.map((p, i) => (
                <div
                  key={p.id}
                  className={`v-depth absolute top-1/2 left-1/2 ${i === tunnel.length - 1 ? "w-[min(60vw,900px)] max-md:w-[90vw]" : "w-[min(38vw,520px)] max-md:w-[60vw]"}`}
                  style={{ transform: `translate(-50%, -50%) translate3d(${pos[i].x}vw, ${pos[i].y}vh, ${-(i + 1) * 900}px)` }}
                >
                  <Img p={p} className="block h-auto w-full rounded-[var(--radius-photo)]" />
                </div>
              ))}
            </div>
          </div>
          <span className="absolute inset-0 bg-ink/40" />
          <Copy split="none" />
        </>
      );
    }
    case 15: {
      const left = [...wall.slice(0, 4), statementPhoto];
      const right = wall.slice(4, 8);
      const col = "v-col absolute top-0 flex w-[24vw] flex-col gap-4 max-md:w-[44vw]";
      return (
        <>
          {/* Each list twice, so the columns are taller than the screen at every size. */}
          <div className={`${col} left-[3vw]`}>{[...left, ...left].map((p, i) => <Img key={i} p={p} className="block h-auto w-full rounded-[var(--radius-photo)]" />)}</div>
          <div className={`${col} right-[3vw]`}>{[...right, ...right].map((p, i) => <Img key={i} p={p} className="block h-auto w-full rounded-[var(--radius-photo)]" />)}</div>
          <span className="absolute inset-0 bg-ink/20 max-md:bg-ink/60" />
          <Copy split="none" narrow />
        </>
      );
    }
    case 16:
      return (
        <>
          <div className="v-photo absolute inset-0"><Img p={statementPhoto} className={full} eager /></div>
          <span className="absolute inset-0 bg-ink/50" />
          <Copy />
        </>
      );
    case 17:
      return (
        <>
          <div className="v-iris absolute inset-0" style={{ clipPath: "circle(100% at 50% 50%)" }}>
            <Img p={statementPhoto} className={full} />
            <span className="absolute inset-0 bg-ink/45" />
          </div>
          <svg className="v-pitch absolute inset-0 z-10 size-full" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid meet" fill="none" stroke="#fff" strokeWidth="2" aria-hidden="true">
            {[
              "M100 100 H1500 V900 H100 Z",
              "M800 100 V900",
              "M650 500 a150 150 0 1 0 300 0 a150 150 0 1 0 -300 0",
              "M100 320 Q320 320 320 500 Q320 680 100 680",
              "M1500 320 Q1280 320 1280 500 Q1280 680 1500 680",
              "M100 440 H70 V560 H100",
              "M1500 440 H1530 V560 H1500",
            ].map((d) => <path key={d} d={d} pathLength={1} vectorEffect="non-scaling-stroke" />)}
          </svg>
          <Copy split="none" />
        </>
      );
    case 18:
    case 24:
      return (
        <>
          <div className="v-photo absolute inset-0"><Img p={statementPhoto} className={full} eager /></div>
          <span className="absolute inset-0 bg-ink/50" />
          <Copy ball />
        </>
      );
    case 19:
      return (
        <>
          <div className="absolute inset-0 grid place-items-center [perspective:1400px]">
            <div className="v-card3d relative w-[min(44vw,600px)] [transform-style:preserve-3d] max-md:w-[78vw]" style={{ aspectRatio: `${statementPhoto.w} / ${statementPhoto.h}` }}>
              <div className="absolute inset-0 grid place-content-center gap-4 rounded-[var(--radius-photo)] bg-yellow p-6 text-center [backface-visibility:hidden]">
                <p className="font-display text-[calc(clamp(0.65rem,1vw,0.95rem)*0.86)] font-bold tracking-[0.08em] text-ink uppercase">Built by football. Powered by community.</p>
                <h2 className="font-serif text-[clamp(1.6rem,3.2vw,3.2rem)] leading-[0.92] text-ink uppercase">Talent was never missing.</h2>
              </div>
              <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <Img p={statementPhoto} className="size-full" />
                <span className="absolute inset-0 bg-ink/35" />
              </div>
            </div>
          </div>
          <p className={`v-last pointer-events-none absolute inset-0 z-30 grid place-content-center px-4 text-center ${head} text-yellow`}>The platform was.</p>
        </>
      );
    case 20: {
      const echo = "font-serif text-[clamp(1.4rem,5.6vw,5.6rem)] leading-none whitespace-nowrap uppercase";
      return (
        <>
          <div className="v-photo absolute inset-0"><Img p={statementPhoto} className={full} /></div>
          <span className="absolute inset-0 bg-ink/45" />
          <div className="pointer-events-none absolute inset-0 z-30 grid place-items-center">
            {Array.from({ length: 9 }, (_, i) =>
              i === 4 ? null : (
                <p key={i} aria-hidden="true" className={`v-echo absolute ${echo} text-transparent [-webkit-text-stroke:1px_#fff]`} style={{ transform: `translateY(${(i - 4) * 1.05}em)` }}>
                  Talent was never missing.
                </p>
              ),
            )}
            {/* Label and last line hang off the solid line, so it sits exactly where the echoes fold to. */}
            <div className="relative text-center">
              <p className={`v-label absolute bottom-full left-1/2 mb-5 w-[90vw] -translate-x-1/2 ${label}`}>Built by football. Powered by community.</p>
              <h2 className={`${echo} text-bone`}>Talent was never missing.</h2>
              <p className={`v-last absolute top-full left-1/2 mt-5 w-[90vw] -translate-x-1/2 ${head} text-yellow`}>The platform was.</p>
            </div>
          </div>
        </>
      );
    }
    case 21: {
      const big = "font-serif text-[clamp(2rem,7.5vw,7.5rem)] leading-none whitespace-nowrap uppercase";
      // Fixed backgrounds line every echo up with one photo behind them. No transforms on
      // these lines (they move by margin), or Chrome stops treating the background as fixed.
      const tex = { backgroundImage: `url(${statementPhoto.src})`, backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed" };
      return (
        <>
          <div className="v-photo absolute inset-0"><Img p={statementPhoto} className={full} /></div>
          <span className="v-photo absolute inset-0 bg-ink/45" />
          <div className="pointer-events-none absolute inset-0 z-30">
            {Array.from({ length: 9 }, (_, i) => (
              <p
                key={i}
                aria-hidden="true"
                className={`v-echo absolute inset-x-0 top-1/2 text-center ${big} bg-clip-text text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.35)]`}
                style={{ ...tex, marginTop: `${(i - 4) * 1.05 - 0.5}em` }}
              >
                Talent was never missing.
              </p>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-0 z-30 grid place-items-center">
            <div className="relative text-center">
              <p className={`v-label absolute bottom-full left-1/2 mb-5 w-[90vw] -translate-x-1/2 ${label}`}>Built by football. Powered by community.</p>
              <h2 className={`v-solid ${big} text-bone`}>Talent was never missing.</h2>
              <p className={`v-last absolute top-full left-1/2 mt-5 w-[90vw] -translate-x-1/2 ${head} text-yellow`}>The platform was.</p>
            </div>
          </div>
        </>
      );
    }
    case 22: {
      const echo = "font-serif text-[clamp(1.4rem,5.6vw,5.6rem)] leading-none whitespace-nowrap uppercase";
      // Four outlined copies stacked away from the solid line: up (-1) or down (+1).
      const copies = (text: string, stroke: string, dir: number, cls: string) =>
        [1, 2, 3, 4].map((k) => (
          <p key={k} aria-hidden="true" className={`${cls} absolute inset-x-0 top-0 text-center ${echo} text-transparent`} style={{ WebkitTextStroke: `1px ${stroke}`, transform: `translateY(${dir * k * 1.05}em)` }}>
            {text}
          </p>
        ));
      return (
        <>
          <div className="v-photo absolute inset-0"><Img p={statementPhoto} className={full} /></div>
          <span className="v-photo absolute inset-0 bg-ink/45" />
          <div className="pointer-events-none absolute inset-0 z-30 grid place-items-center">
            <div className="relative text-center">
              <p className={`v-label absolute bottom-full left-1/2 mb-5 w-[90vw] -translate-x-1/2 ${label}`}>Built by football. Powered by community.</p>
              <div className="relative">
                {copies("Talent was never missing.", "#fff", -1, "v-echo-up")}
                <h2 className={`v-solid ${echo} text-bone`}>Talent was never missing.</h2>
              </div>
              <div className="relative mt-[0.2em]">
                {copies("The platform was.", "#ffea00", 1, "v-echo-down")}
                <p className={`v-last ${echo} text-yellow`}>The platform was.</p>
              </div>
            </div>
          </div>
        </>
      );
    }
    case 23: {
      const echo = "font-serif text-[clamp(1.4rem,5.6vw,5.6rem)] leading-none whitespace-nowrap uppercase";
      return (
        <>
          <div className="v-photo absolute inset-0"><Img p={statementPhoto} className={full} /></div>
          <span className="v-photo absolute inset-0 bg-ink/45" />
          <div className="pointer-events-none absolute inset-0 z-20 [perspective:900px]">
            <div className="v-world absolute inset-0 [transform-style:preserve-3d]">
              {Array.from({ length: 8 }, (_, k) => (
                <p key={k} aria-hidden="true" className={`v-echo absolute top-1/2 left-1/2 ${echo} text-transparent [-webkit-text-stroke:1px_#fff]`} style={{ transform: `translate(-50%, -50%) translateZ(${-k * 500}px)` }}>
                  Talent was never missing.
                </p>
              ))}
              <h2 className={`absolute top-1/2 left-1/2 ${echo} text-bone`} style={{ transform: "translate(-50%, -50%) translateZ(-4000px)" }}>Talent was never missing.</h2>
            </div>
          </div>
          {/* An invisible copy of the line holds the label and last line where the solid line lands. */}
          <div className="pointer-events-none absolute inset-0 z-30 grid place-items-center">
            <div className="relative text-center">
              <p className={`v-label absolute bottom-full left-1/2 mb-5 w-[90vw] -translate-x-1/2 ${label}`}>Built by football. Powered by community.</p>
              <p aria-hidden="true" className={`invisible ${echo}`}>Talent was never missing.</p>
              <p className={`v-last absolute top-full left-1/2 mt-5 w-[90vw] -translate-x-1/2 ${head} text-yellow`}>The platform was.</p>
            </div>
          </div>
        </>
      );
    }
    case 25:
      return (
        <>
          <div className="v-photo absolute inset-0"><Img p={statementPhoto} className={full} eager /></div>
          <span className="absolute inset-0 bg-ink/50" />
          <svg className="absolute inset-0 z-20 size-full" viewBox="0 0 1600 1000" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path className="v-trail" d="M -60 900 C 300 900 400 780 700 780 S 1250 780 1400 560 S 1520 200 1700 40" pathLength={1} stroke="#ffea00" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="v-ball2 absolute top-0 left-0 z-40 block size-[clamp(18px,2vw,30px)]" aria-hidden="true">{ballSvg}</span>
          <Copy />
        </>
      );
    case 26: {
      const reel = [...wall.slice(0, 6), statementPhoto];
      return (
        <>
          <div className="v-strip absolute inset-y-[18vh] left-0 flex items-center gap-6 pl-[50vw]">
            {reel.map((p) => <Img key={p.id} p={p} className="v-reel h-full w-auto max-w-none rounded-[var(--radius-photo)] opacity-25" />)}
          </div>
          <span className="absolute inset-0 bg-ink/30" />
          <span className="v-ball2 absolute bottom-[10vh] left-1/2 z-30 block size-[clamp(18px,2vw,30px)] -translate-x-1/2" aria-hidden="true">{ballSvg}</span>
          <Copy />
        </>
      );
    }
    case 27: {
      const words = ["Talent", "was", "never", "missing."];
      const side = [[-1, -1], [1, 1], [-1, 1], [1, -1]];
      const step = 700;
      return (
        <>
          <div className="absolute inset-0 [perspective:900px]">
            <div className="v-world absolute inset-0 [transform-style:preserve-3d]">
              {/* Depth order: photo, word, photo, word ... then the main photo at the end. */}
              {wall.slice(0, 4).map((p, i) => {
                const z = -(i * 2 + 1) * step;
                const k = i * 2 + 2;
                return (
                  <div key={p.id} data-z={z} className="v-depth absolute top-1/2 left-1/2 w-[min(38vw,520px)] max-md:w-[60vw]" style={{ transform: `translate(-50%, -50%) translate3d(${side[i][0] * 14 * k}vw, ${side[i][1] * 8 * k}vh, ${z}px)` }}>
                    <Img p={p} className="block h-auto w-full rounded-[var(--radius-photo)]" />
                  </div>
                );
              })}
              {words.map((w, i) => {
                const z = -(i * 2 + 2) * step;
                return (
                  <p key={w} aria-hidden="true" data-z={z} data-word="" className="v-depth absolute top-1/2 left-1/2 font-serif text-[clamp(3rem,12vw,12rem)] leading-none whitespace-nowrap text-bone uppercase" style={{ transform: `translate(-50%, -50%) translateZ(${z}px)` }}>
                    {w}
                  </p>
                );
              })}
              <div className="absolute top-1/2 left-1/2 w-[min(60vw,900px)] max-md:w-[90vw]" style={{ transform: `translate(-50%, -50%) translateZ(${-9 * step}px)` }}>
                <Img p={statementPhoto} className="block h-auto w-full rounded-[var(--radius-photo)]" />
              </div>
            </div>
          </div>
          <span className="absolute inset-0 bg-ink/40" />
          <Copy split="none" />
        </>
      );
    }
    case 28: {
      const hall = wall.slice(0, 8);
      const step = 900;
      return (
        <>
          <div className="absolute inset-0 [perspective:700px]">
            <div className="v-world absolute inset-0 [transform-style:preserve-3d]">
              {/* Floor: two faint rails running away from the camera. */}
              <div className="absolute top-1/2 left-1/2 h-[6000px] w-[76vw] border-x border-bone/25" style={{ transform: "translate(-50%, -50%) translate3d(0, 34vh, -3200px) rotateX(90deg)" }} />
              {hall.map((p, i) => {
                const left = i % 2 === 0;
                const z = -(Math.floor(i / 2) + 1) * step; // one photo per wall at each depth
                return (
                  <div key={p.id} data-z={z} className="v-depth absolute top-1/2 left-1/2 h-[58vh]" style={{ aspectRatio: `${p.w} / ${p.h}`, transform: `translate(-50%, -50%) translate3d(${left ? -44 : 44}vw, 0, ${z}px) rotateY(${left ? 90 : -90}deg)` }}>
                    <Img p={p} className="size-full rounded-[var(--radius-photo)]" />
                  </div>
                );
              })}
              <div className="absolute top-1/2 left-1/2 w-[min(64vw,980px)] max-md:w-[88vw]" style={{ transform: `translate(-50%, -50%) translateZ(${-(hall.length / 2 + 1) * step}px)` }}>
                <Img p={statementPhoto} className="block h-auto w-full rounded-[var(--radius-photo)]" />
              </div>
            </div>
          </div>
          <span className="absolute inset-0 bg-ink/30" />
          <Copy split="none" />
        </>
      );
    }
    case 29: {
      const ring = wall.slice(0, 8);
      const step = 600;
      return (
        <>
          <div className="absolute inset-0 [perspective:900px]">
            <div className="v-world absolute inset-0 [transform-style:preserve-3d]">
              {ring.map((p, i) => {
                const a = (i * Math.PI * 2) / 5;
                return (
                  <div key={p.id} className="v-depth absolute top-1/2 left-1/2 w-[min(30vw,420px)] max-md:w-[52vw]" style={{ transform: `translate(-50%, -50%) translate3d(${(Math.cos(a) * 40).toFixed(2)}vw, ${(Math.sin(a) * 32).toFixed(2)}vh, ${-(i + 1) * step}px)` }}>
                    <Img p={p} className="v-upright block h-auto w-full rounded-[var(--radius-photo)]" />
                  </div>
                );
              })}
              <div className="absolute top-1/2 left-1/2 w-[min(60vw,900px)] max-md:w-[90vw]" style={{ transform: `translate(-50%, -50%) translateZ(${-(ring.length + 1) * step}px)` }}>
                <Img p={statementPhoto} className="v-upright block h-auto w-full rounded-[var(--radius-photo)]" />
              </div>
            </div>
          </div>
          <span className="absolute inset-0 bg-ink/40" />
          <Copy split="none" />
        </>
      );
    }
    default:
      return (
        <>
          <div className="v-grid absolute inset-0 grid grid-cols-3 grid-rows-3 gap-3 p-3" style={{ transformOrigin: "50% 50%" }}>
            {[...wall.slice(0, 4), statementPhoto, ...wall.slice(4, 8)].map((p, i) => (
              <div key={p.id + i} className={`relative grid place-items-center overflow-hidden bg-night ${i === 4 ? "v-centre" : "v-tile"}`}>
                <Img p={p} className="max-h-full max-w-full" />
              </div>
            ))}
          </div>
          <span className="v-shade absolute inset-0 bg-ink/0" />
          <Copy split="none" />
        </>
      );
  }
}

export function MomentVariant({ v }: { v: number }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current!;
      const stage = section.querySelector<HTMLElement>(".v-stage")!;
      const q = gsap.utils.selector(section);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: stage, start: "top top", end: "+=300%", pin: true, scrub: 0.6 } });
        const last = q(".v-last");
        switch (v) {
          case 1:
            gsap.set(q(".v-word"), { opacity: 0.18 });
            gsap.set(q(".v-label"), { opacity: 0.18 });
            gsap.set(last, { autoAlpha: 0, y: 30 });
            tl.fromTo(q(".v-photo"), { scale: 1.12 }, { scale: 1, duration: 3 }, 0)
              .to(q(".v-label"), { opacity: 1, duration: 0.4 }, 0.2)
              .to(q(".v-word"), { opacity: 1, duration: 0.3, stagger: 0.35 }, 0.6)
              .to(last, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, 2.4);
            break;
          case 2: {
            const cuts = q(".v-cut");
            const count = q(".v-count")[0];
            gsap.set(last, { autoAlpha: 0 });
            cuts.forEach((c, i) => {
              if (i === 0) return;
              tl.set(c, { visibility: "visible" }, i).call(() => { if (count) count.textContent = `${String(i + 1).padStart(2, "0")} / 05`; }, [], i);
            });
            tl.set(last, { autoAlpha: 1 }, cuts.length - 0.5).to({}, { duration: 0.5 });
            // Scrolling back up must restore the counter too.
            tl.eventCallback("onUpdate", () => {
              const i = Math.min(cuts.length - 1, Math.floor(tl.time()));
              if (count) count.textContent = `${String(i + 1).padStart(2, "0")} / 05`;
            });
            break;
          }
          case 3:
            gsap.set(last, { autoAlpha: 0, y: 30 });
            tl.fromTo(q(".v-iris"), { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", duration: 2, ease: "power2.inOut" }, 0)
              .to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, 1.7)
              .to({}, { duration: 0.6 });
            break;
          case 4:
            gsap.set(last, { autoAlpha: 0, y: 40 });
            tl.fromTo(q(".v-photo"), { scale: 0.85 }, { scale: 1, duration: 2 }, 0.3)
              .to(q(".v-door-l"), { xPercent: -100, duration: 1.6, ease: "power2.inOut" }, 0.4)
              .to(q(".v-door-r"), { xPercent: 100, duration: 1.6, ease: "power2.inOut" }, 0.4)
              .to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, 1.8)
              .to({}, { duration: 0.5 });
            break;
          case 5: {
            const cards = q(".v-card");
            gsap.set(last, { autoAlpha: 0, y: 30 });
            cards.forEach((c, i) => {
              if (i === 0) return;
              tl.fromTo(c, { yPercent: 110, rotate: i % 2 ? 3 : -3 }, { yPercent: 0, rotate: 0, duration: 1, ease: "power2.out" }, i - 1)
                .to(cards[i - 1], { scale: 0.92, autoAlpha: 0.5, duration: 1 }, i - 1);
            });
            tl.to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, cards.length - 1.6).to({}, { duration: 0.4 });
            break;
          }
          case 6: {
            const strip = q(".v-strip")[0] as HTMLElement;
            gsap.set(last, { autoAlpha: 0, y: 30 });
            tl.to(strip, { x: () => -(strip.scrollWidth - stage.clientWidth * 0.84), duration: 3 }, 0)
              .fromTo(q(".v-copy"), { x: () => stage.clientWidth * 0.08 }, { x: () => -stage.clientWidth * 0.08, duration: 3 }, 0)
              .to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, 1.8);
            break;
          }
          case 7: {
            const letters = q(".v-letter");
            gsap.set(last, { autoAlpha: 0, y: 30 });
            tl.from(letters, {
              x: () => gsap.utils.random(-0.45, 0.45) * stage.clientWidth,
              y: () => gsap.utils.random(-0.4, 0.4) * stage.clientHeight,
              rotate: () => gsap.utils.random(-60, 60),
              opacity: 0,
              duration: 1.6,
              ease: "power3.out",
              stagger: { amount: 0.4, from: "random" },
            }, 0)
              .from(q(".v-label"), { autoAlpha: 0, y: -20, duration: 0.4 }, 1.2)
              .to(q(".v-photo"), { opacity: 1, duration: 0.8 }, 1.6)
              .to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, 2.3);
            break;
          }
          case 8:
            gsap.set(last, { autoAlpha: 0, scale: 0.92 });
            tl.to(q(".v-wipe"), { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "power2.inOut" }, 0)
              .to({}, { duration: 0.6 })
              .to(q(".v-wipe"), { clipPath: "inset(0 0 0 100%)", duration: 0.9, ease: "power2.inOut" })
              .to(last, { autoAlpha: 1, scale: 1, duration: 0.6 }, "-=0.3")
              .to({}, { duration: 0.4 });
            break;
          case 9: {
            const dark = q(".v-dark")[0] as HTMLElement;
            const light = { x: 15, y: 70, k: 0 };
            const paint = () => {
              dark.style.setProperty("--lx", `${light.x}%`);
              dark.style.setProperty("--ly", `${light.y}%`);
              dark.style.opacity = String(1 - light.k);
            };
            paint();
            gsap.set(q(".v-line1, .v-label"), { autoAlpha: 0.25 });
            gsap.set(last, { autoAlpha: 0, y: 30 });
            tl.to(light, { x: 50, y: 40, duration: 1, onUpdate: paint }, 0)
              .to(light, { x: 85, y: 60, duration: 1, onUpdate: paint }, 1)
              .to(q(".v-line1, .v-label"), { autoAlpha: 1, duration: 0.6 }, 0.6)
              .to(light, { k: 1, duration: 0.5, ease: "power2.in", onUpdate: paint }, 2)
              .to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, 2.2);
            break;
          }
          case 11: {
            const mask = q(".v-mask")[0];
            gsap.set(q(".v-copy"), { autoAlpha: 0 });
            tl.fromTo(mask, { scale: 1 }, { scale: 28, duration: 2, ease: "power2.in" }, 0)
              // Fade the sheet while it grows, so the zoom never ends on a black letter gap.
              .to(mask, { autoAlpha: 0, duration: 0.7 }, 1.1)
              .to(q(".v-copy"), { autoAlpha: 1, duration: 0.6 }, 1.8)
              .to({}, { duration: 0.5 });
            break;
          }
          case 12: {
            const cells = q(".v-cell");
            gsap.set(last, { autoAlpha: 0, y: 30 });
            for (let c = 0; c < 8; c++) {
              tl.to(cells.filter((_, i) => i % 8 === c), { autoAlpha: 0, duration: 0.12, stagger: { each: 0.05, from: "random" } }, c * 0.24);
            }
            tl.to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, 2.2).to({}, { duration: 0.4 });
            break;
          }
          case 13: {
            const flaps = q(".v-flap") as HTMLElement[];
            const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
            gsap.set(last, { autoAlpha: 0, y: 30 });
            // Glyph comes from scroll time, not Math.random, so a paused scroll shows a still board.
            const paint = () => {
              const t = tl.time();
              flaps.forEach((f, i) => {
                f.textContent = t >= 0.3 + i * 0.09 ? f.dataset.c! : glyphs[(Math.floor(t * 24) + i * 7) % glyphs.length];
              });
            };
            tl.fromTo(q(".v-photo"), { opacity: 0.3 }, { opacity: 1, duration: 2.6 }, 0)
              .to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, 2.4)
              .to({}, { duration: 0.4 });
            tl.eventCallback("onUpdate", paint);
            paint();
            break;
          }
          case 14: {
            const cards = q(".v-depth");
            const step = 900;
            const end = cards.length * step - 120; // last photo stops just in front of the camera
            gsap.set(last, { autoAlpha: 0, y: 30 });
            tl.fromTo(q(".v-world"), { z: 0 }, { z: end, duration: 3 }, 0);
            // Each photo fades just before it reaches the camera.
            cards.slice(0, -1).forEach((c, i) => tl.to(c, { autoAlpha: 0, duration: 0.3 }, (3 * (i + 1) * step) / end - 0.35));
            tl.to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, 2.6).to({}, { duration: 0.4 });
            break;
          }
          case 15: {
            const [l, r] = q(".v-col") as HTMLElement[];
            gsap.set(last, { autoAlpha: 0, y: 30 });
            tl.fromTo(l, { y: 0 }, { y: () => -(l.offsetHeight - stage.clientHeight), duration: 3 }, 0)
              .fromTo(r, { y: () => -(r.offsetHeight - stage.clientHeight) }, { y: 0, duration: 3 }, 0)
              .to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, 2);
            break;
          }
          case 16: {
            const words = q(".v-word");
            const big = words[0] as HTMLElement;
            // Start centred on the stage at 92% of its width; measured before any transform is set.
            const r = big.getBoundingClientRect();
            const s = stage.getBoundingClientRect();
            const from = { x: s.left + s.width / 2 - (r.left + r.width / 2), y: s.top + s.height / 2 - (r.top + r.height / 2), scale: (s.width * 0.92) / r.width };
            gsap.set(words.slice(1), { autoAlpha: 0 });
            gsap.set(q(".v-label"), { autoAlpha: 0 });
            gsap.set(last, { autoAlpha: 0, y: 30 });
            tl.fromTo(big, { ...from, transformOrigin: "50% 50%" }, { x: 0, y: 0, scale: 1, duration: 2, ease: "power2.inOut" }, 0)
              .fromTo(q(".v-photo"), { opacity: 0 }, { opacity: 1, duration: 1.2 }, 0.8)
              .to(words.slice(1), { autoAlpha: 1, duration: 0.3, stagger: 0.15 }, 1.5)
              .to(q(".v-label"), { autoAlpha: 1, duration: 0.4 }, 1.8)
              .to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, 2.2)
              .to({}, { duration: 0.4 });
            break;
          }
          case 17: {
            const lines = q(".v-pitch path");
            gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 });
            gsap.set(q(".v-label, .v-line1"), { autoAlpha: 0 });
            gsap.set(last, { autoAlpha: 0, y: 30 });
            tl.to(lines, { strokeDashoffset: 0, duration: 1.1, stagger: 0.08, ease: "power1.inOut" }, 0)
              .to(q(".v-label, .v-line1"), { autoAlpha: 1, duration: 0.4 }, 0.7)
              .fromTo(q(".v-iris"), { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", duration: 1.3, ease: "power2.inOut" }, 1.2)
              .to(q(".v-pitch"), { autoAlpha: 0.3, duration: 0.6 }, 1.8)
              .to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, 2.3)
              .to({}, { duration: 0.4 });
            break;
          }
          case 18: {
            const ball = q(".v-ball")[0] as HTMLElement;
            const line = q(".v-line1")[0] as HTMLElement;
            const words = q(".v-word");
            gsap.set(words, { opacity: 0.2 });
            gsap.set(q(".v-photo"), { opacity: 0 });
            gsap.set(last, { autoAlpha: 0, y: 30 });
            tl.fromTo(ball, { x: 0, rotate: 0 }, { x: () => line.offsetWidth - ball.offsetWidth, rotate: 900, duration: 2 }, 0)
              .to(ball, { y: () => -ball.offsetWidth * 1.4, duration: 0.25, ease: "sine.out", yoyo: true, repeat: 7 }, 0)
              .to(words, { opacity: 1, duration: 0.15, stagger: 2 / words.length }, 0.1)
              // The kick: up and out of the frame.
              .to(ball, { x: () => line.offsetWidth + stage.clientWidth * 0.2, y: () => -stage.clientHeight * 0.6, autoAlpha: 0, duration: 0.6, ease: "power2.out" }, 2)
              .to(q(".v-photo"), { opacity: 1, duration: 0.6 }, 2.1)
              .to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, 2.4)
              .to({}, { duration: 0.4 });
            break;
          }
          case 19: {
            const card = q(".v-card3d")[0] as HTMLElement;
            gsap.set(last, { autoAlpha: 0, y: 30 });
            tl.to(card, { rotateY: 180, duration: 1.2, ease: "power2.inOut" }, 0.2)
              .to(card, { scale: () => Math.min(stage.clientWidth / card.offsetWidth, stage.clientHeight / card.offsetHeight), duration: 1.2, ease: "power2.inOut" }, 1.2)
              .to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, 2.2)
              .to({}, { duration: 0.4 });
            break;
          }
          case 20: {
            gsap.set(q(".v-label, .v-photo"), { autoAlpha: 0 });
            gsap.set(last, { autoAlpha: 0, y: 30 });
            tl.to(q(".v-echo"), { y: 0, autoAlpha: 0, duration: 1.4, ease: "power3.inOut", stagger: { each: 0.05, from: "edges" } }, 0)
              .to(q(".v-label"), { autoAlpha: 1, duration: 0.4 }, 1.2)
              .to(q(".v-photo"), { autoAlpha: 1, duration: 0.8 }, 1.3)
              .to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, 2.1)
              .to({}, { duration: 0.4 });
            break;
          }
          case 21: {
            gsap.set(q(".v-label, .v-photo, .v-solid"), { autoAlpha: 0 });
            gsap.set(last, { autoAlpha: 0, y: 30 });
            tl.to(q(".v-echo"), { marginTop: "-0.5em", autoAlpha: 0, duration: 1.4, ease: "power3.inOut", stagger: { each: 0.05, from: "edges" } }, 0)
              .to(q(".v-solid"), { autoAlpha: 1, duration: 0.5 }, 1.0)
              .to(q(".v-label"), { autoAlpha: 1, duration: 0.4 }, 1.2)
              .to(q(".v-photo"), { autoAlpha: 1, duration: 0.8 }, 1.3)
              .to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, 2.1)
              .to({}, { duration: 0.4 });
            break;
          }
          case 22: {
            gsap.set(q(".v-label, .v-photo"), { autoAlpha: 0 });
            gsap.set(q(".v-solid"), { autoAlpha: 0.25 });
            gsap.set(last, { autoAlpha: 0.25 });
            tl.to(q(".v-echo-up"), { y: 0, autoAlpha: 0, duration: 1.2, ease: "power3.inOut", stagger: { each: 0.08, from: "end" } }, 0)
              .to(q(".v-solid"), { autoAlpha: 1, duration: 0.4 }, 0.9)
              .to(q(".v-label"), { autoAlpha: 1, duration: 0.4 }, 1.1)
              .to(q(".v-echo-down"), { y: 0, autoAlpha: 0, duration: 1.2, ease: "power3.inOut", stagger: { each: 0.08, from: "end" } }, 0.8)
              .to(q(".v-photo"), { autoAlpha: 1, duration: 0.8 }, 1.4)
              .to(last, { autoAlpha: 1, duration: 0.4 }, 1.8)
              .to({}, { duration: 0.5 });
            break;
          }
          case 23: {
            const echoes = q(".v-echo");
            const step = 500;
            const end = echoes.length * step; // the solid line lands at z = 0
            gsap.set(q(".v-label, .v-photo"), { autoAlpha: 0 });
            gsap.set(last, { autoAlpha: 0, y: 30 });
            tl.fromTo(q(".v-world"), { z: 0 }, { z: end, duration: 3 }, 0);
            // Each echo fades just after it reaches the camera.
            echoes.forEach((e, k) => {
              const arrive = (3 * k * step) / end;
              gsap.set(e, { autoAlpha: Math.max(0.08, 1 - k * 0.16) });
              if (k > 0) tl.to(e, { autoAlpha: 1, duration: arrive - 0.1 }, 0);
              tl.to(e, { autoAlpha: 0, duration: 0.25 }, arrive);
            });
            tl.to(q(".v-photo"), { autoAlpha: 1, duration: 0.6 }, 2.5)
              .to(q(".v-label"), { autoAlpha: 1, duration: 0.4 }, 2.8)
              .to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, 3)
              .to({}, { duration: 0.4 });
            break;
          }
          case 24: {
            const ball = q(".v-ball")[0] as HTMLElement;
            const line = q(".v-line1")[0] as HTMLElement;
            const words = q(".v-word") as HTMLElement[];
            gsap.set(ball, { bottom: "auto", top: 0 });
            const bs = ball.offsetWidth;
            // Under each word's baseline; offsets are relative to the line (the ball's offsetParent too).
            const spot = (w: HTMLElement) => ({ x: w.offsetLeft + w.offsetWidth / 2 - bs / 2, y: w.offsetTop + w.offsetHeight * 0.92 - bs / 2 });
            const first = spot(words[0]);
            gsap.set(ball, { x: first.x - bs * 6, y: first.y, rotate: 0 });
            gsap.set(words, { opacity: 0.2 });
            gsap.set(q(".v-photo"), { opacity: 0 });
            gsap.set(last, { autoAlpha: 0, y: 30 });
            words.forEach((w, i) => {
              const s = spot(w);
              const t = 0.1 + i * 0.5;
              tl.to(ball, { x: s.x, rotate: `+=240`, duration: 0.5 }, t)
                .to(ball, { y: s.y - bs * 3, duration: 0.25, ease: "sine.out" }, t)
                .to(ball, { y: s.y, duration: 0.25, ease: "sine.in" }, t + 0.25)
                // The touch: the word jumps and turns solid.
                .to(w, { opacity: 1, y: -w.offsetHeight * 0.18, duration: 0.1, ease: "power2.out" }, t + 0.5)
                .to(w, { y: 0, duration: 0.15, ease: "power2.in" }, t + 0.6);
            });
            tl.to(ball, { x: () => line.offsetWidth + stage.clientWidth * 0.2, y: () => -stage.clientHeight * 0.6, autoAlpha: 0, duration: 0.6, ease: "power2.out" }, 2.2)
              .to(q(".v-photo"), { opacity: 1, duration: 0.6 }, 2.3)
              .to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, 2.6)
              .to({}, { duration: 0.4 });
            break;
          }
          case 25: {
            const trail = q(".v-trail")[0] as unknown as SVGPathElement;
            const ball = q(".v-ball2")[0];
            gsap.set(trail, { strokeDasharray: 1, strokeDashoffset: 1 });
            gsap.set(q(".v-word"), { opacity: 0.2 });
            gsap.set(q(".v-photo"), { opacity: 0 });
            gsap.set(last, { autoAlpha: 0, y: 30 });
            tl.to(ball, { motionPath: { path: trail, align: trail, alignOrigin: [0.5, 0.5] as [number, number] }, rotate: 1080, duration: 2.2 }, 0)
              .to(trail, { strokeDashoffset: 0, duration: 2.2 }, 0)
              .to(q(".v-word"), { opacity: 1, duration: 0.15, stagger: 0.3 }, 0.4)
              .to(trail, { opacity: 0.35, duration: 0.5 }, 2.2)
              .to(q(".v-photo"), { opacity: 1, duration: 0.6 }, 2)
              .to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, 2.3)
              .to({}, { duration: 0.4 });
            break;
          }
          case 26: {
            const strip = q(".v-strip")[0] as HTMLElement;
            const reel = q(".v-reel") as HTMLElement[];
            const ball = q(".v-ball2")[0];
            const lastPhoto = reel[reel.length - 1];
            // A photo is fully lit when its centre is over the ball (stage centre), dim 25% away from it.
            const light = () => {
              const sc = stage.getBoundingClientRect();
              const mid = sc.left + sc.width / 2;
              reel.forEach((p) => {
                const r = p.getBoundingClientRect();
                const d = Math.abs(r.left + r.width / 2 - mid) / (r.width * 0.6);
                p.style.opacity = String(0.25 + 0.75 * Math.max(0, 1 - d));
              });
            };
            gsap.set(q(".v-word"), { opacity: 0.2 });
            gsap.set(last, { autoAlpha: 0, y: 30 });
            tl.to(strip, { x: () => -(lastPhoto.offsetLeft + lastPhoto.offsetWidth / 2 - stage.clientWidth / 2), duration: 2.4 }, 0)
              .to(ball, { rotate: 1440, duration: 2.4 }, 0)
              .to(ball, { y: () => -ball.getBoundingClientRect().height * 1.6, duration: 0.24, ease: "sine.out", yoyo: true, repeat: 9 }, 0)
              .to(q(".v-word"), { opacity: 1, duration: 0.15, stagger: 0.5 }, 0.3)
              .to(ball, { y: () => -stage.clientHeight * 0.7, autoAlpha: 0, duration: 0.5, ease: "power2.out" }, 2.45)
              .to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, 2.6)
              .to({}, { duration: 0.4 });
            tl.eventCallback("onUpdate", light);
            light();
            break;
          }
          case 27:
          case 28:
          case 29: {
            const world = q(".v-world")[0];
            const items = q(".v-depth") as HTMLElement[];
            const step = v === 27 ? 700 : v === 28 ? 900 : 600;
            const stops = v === 27 ? 9 : v === 28 ? 5 : 9; // depth index of the end photo
            const end = stops * step - (v === 28 ? 200 : 120);
            const at = (z: number) => (3 * z) / end; // time an item at depth z reaches the camera
            gsap.set(last, { autoAlpha: 0, y: 30 });
            if (v === 27) gsap.set(q(".v-copy"), { autoAlpha: 0 });
            tl.fromTo(world, { z: 0, rotate: 0 }, { z: end, rotate: v === 29 ? -140 : 0, duration: 3 }, 0);
            // Photos stay upright while the tube turns.
            if (v === 29) tl.fromTo(q(".v-upright"), { rotate: 0 }, { rotate: 140, duration: 3 }, 0);
            items.forEach((el, i) => {
              // Side photos (29, 28) may pass the screen plane and grow off the edge; they fade
              // ~300px in front of it, well short of the perspective point.
              const fade = (d: number) => tl.to(el, { autoAlpha: 0, duration: 0.2 }, Math.min(2.7, Math.max(0, at(d) - 0.1)));
              if (v === 29) return fade((i + 1) * step + 300);
              const z = -Number(el.dataset.z);
              // Words stay readable as they pass; photos go just before. Wall photos go when their near edge arrives.
              if (el.dataset.word !== undefined) return tl.to(el, { autoAlpha: 0, duration: 0.2 }, at(z) - 0.05);
              if (v === 28) return fade(z - el.offsetWidth / 2 + 300);
              tl.to(el, { autoAlpha: 0, duration: 0.25 }, Math.max(0, at(z) - 0.3));
            });
            if (v === 27) tl.to(q(".v-copy"), { autoAlpha: 1, duration: 0.4 }, 2.7);
            tl.to(last, { autoAlpha: 1, y: 0, duration: 0.5 }, 2.7).to({}, { duration: 0.4 });
            break;
          }
          default: {
            const centre = q(".v-centre")[0] as HTMLElement;
            gsap.set(q(".v-copy"), { autoAlpha: 0 });
            // Scale the grid so the centre cell fills the stage (cells are 1/3 of it).
            tl.to(q(".v-grid"), { scale: 3.1, duration: 2, ease: "power2.inOut" }, 0)
              .to(q(".v-tile"), { autoAlpha: 0, duration: 1 }, 0.9)
              .to(centre, { backgroundColor: "transparent", duration: 0.5 }, 1.5)
              .to(q(".v-shade"), { backgroundColor: "rgba(23,23,23,0.45)", duration: 0.5 }, 1.6)
              .to(q(".v-copy"), { autoAlpha: 1, duration: 0.6 }, 1.8)
              .to({}, { duration: 0.5 });
          }
        }
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [v] },
  );

  return (
    <section ref={root} data-tone="bone" className="canvas-night relative overflow-x-clip">
      <div className="v-stage relative h-svh overflow-hidden bg-night">
        <Stage v={v} />
      </div>
    </section>
  );
}
