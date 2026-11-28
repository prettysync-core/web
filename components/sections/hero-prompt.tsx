"use client";

import { useEffect, useState } from "react";

const examples = [
  "Alert me when someone enters the parts store after hours.",
  "Tell me which parts left the store today, and who took them.",
  "Count the vehicles waiting at the service bay.",
  "Flag anyone on the workshop floor without safety gear.",
];

const TYPE_MS = 38;
const DELETE_MS = 18;
const HOLD_MS = 2200;

/**
 * A request typed out one character at a time, then cleared for the next
 * one. Screen readers get the full list once instead of the animation, and
 * reduced motion shows the first request without typing.
 */
export function HeroPrompt() {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const text = examples[index];
    let delay = deleting ? DELETE_MS : TYPE_MS;
    if (!deleting && length === text.length) delay = HOLD_MS;
    if (deleting && length === 0) delay = 400;

    const timer = window.setTimeout(() => {
      if (!deleting && length === text.length) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((value) => (value + 1) % examples.length);
      } else setLength((value) => value + (deleting ? -1 : 1));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [index, length, deleting, reduced]);

  const shown = reduced ? examples[0] : examples[index].slice(0, length);

  return (
    <div className="mt-10 max-w-[38rem] rounded-md border bg-background/60 px-4 py-3 backdrop-blur-sm md:mt-12">
      <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
        Ask for what you need
      </p>
      <p className="sr-only">Example requests: {examples.join(" ")}</p>
      {/* Two lines are always reserved so typing never moves the layout. */}
      <p aria-hidden="true" className="mt-2 min-h-[3.3em] text-base sm:min-h-[1.65em] sm:text-lg">
        {shown}
        <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[0.15em] animate-[caret_1s_steps(1)_infinite] bg-accent motion-reduce:animate-none" />
      </p>
    </div>
  );
}
