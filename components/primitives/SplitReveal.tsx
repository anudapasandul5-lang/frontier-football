import { Fragment, type CSSProperties, type ElementType } from "react";

/* A headline whose words rise out of their own line, one after another, when
   the reveal observer reaches it. Every word is plain text in the server HTML;
   the lowered pre-state exists only under data-motion="on" (globals.css), so
   JS off or reduced motion shows the headline as set. `lines` keeps authored
   line breaks; each line is a block. */
export function SplitReveal({
  as: Tag = "h2",
  lines,
  id,
  className = "",
  lineClassName = "",
  step = 55,
  smallStop = false,
  stopGap = false,
  stopClass = "",
  wordClass = {},
}: {
  as?: ElementType;
  lines: string[];
  id?: string;
  className?: string;
  lineClassName?: string;
  step?: number;
  /* Draw a headline's closing full stop smaller than the letters. */
  smallStop?: boolean;
  /* A small gap before the closing full stop; Akira sets it tight to the letter (owner, 2026-11-28). */
  stopGap?: boolean;
  /* Colour/style the closing full stop independently. */
  stopClass?: string;
  /* Colour single words, keyed by the word without its closing full stop (owner, 2026-12-02). */
  wordClass?: Record<string, string>;
}) {
  let i = 0;
  return (
    <Tag id={id} data-reveal className={`split ${className}`}>
      {lines.map((line, l) => (
        <Fragment key={l}>
        {/* A space between line blocks, so the accessible name reads "Who we
            are", not "Who weare". Blocks render it invisibly. */}
        {l > 0 ? " " : null}
        <span className={`block ${lineClassName}`}>
          {line.split(" ").map((word, w, words) => (
            <Fragment key={w}>
              <span className="split__w">
                <span className={`split__i ${wordClass[word.replace(/\.$/, "")] ?? ""}`} style={{ "--d": `${i++ * step}ms` } as CSSProperties}>
                  {l === lines.length - 1 && w === words.length - 1 && word.endsWith(".") && (smallStop || stopGap || stopClass) ? (
                    <>{word.slice(0, -1)}<span className={`${smallStop ? `text-[0.6em] ${stopGap ? "ml-[0.2em]" : ""}` : stopGap ? "ml-[0.12em]" : ""} ${stopClass}`.trim()}>.</span></>
                  ) : word}
                </span>
              </span>
              {w < words.length - 1 ? " " : null}
            </Fragment>
          ))}
        </span>
        </Fragment>
      ))}
    </Tag>
  );
}
