"use client";

// The steps of the first class, with a person beside them who straightens up as the
// visitor scrolls through the list. The pose follows the scroll continuously, so every
// bit of reading moves it. With "reduce motion" on, the person stands aligned and still.

import { useEffect, useRef, useState } from "react";
import { FLOOR, LINE_X, Posture } from "./Posture";

type Step = { name: string; text: string; time: string };

export function StepsSpine({
  steps,
  label,
  children,
}: {
  steps: Step[];
  label: string;
  children?: React.ReactNode;
}) {
  const list = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(media.matches);
    sync();
    media.addEventListener("change", sync);
    let frame = 0;
    // How far the middle of the screen has travelled down the list: 0 at its top, 1 at its bottom.
    const measure = () => {
      frame = 0;
      const el = list.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      const mid = window.innerHeight * 0.55;
      setProgress(Math.min(1, Math.max(0, (mid - box.top) / box.height)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      media.removeEventListener("change", sync);
    };
  }, []);

  const pose = still ? 1 : progress;
  // A step is marked as read once the middle of the screen reaches it.
  const read = still ? steps.length : Math.ceil(progress * steps.length);

  return (
    <div className="pr-steps-grid">
      <div className="pr-steps-col">
        <ol className="pr-steps" ref={list}>
          {steps.map((s, i) => (
            <li key={s.name} className={i < read ? "is-read" : undefined}>
              <span className="pr-step-n" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3>
                  {s.name} <span className="pr-step-time">{s.time}</span>
                </h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        {children}
      </div>
      <figure className="pr-steps-figure" aria-hidden="true">
        <svg viewBox="60 0 200 640">
          <line
            className="pr-steps-line"
            x1={LINE_X}
            y1="4"
            x2={LINE_X}
            y2={FLOOR + 16}
          />
          <Posture pose={pose} />
        </svg>
        <figcaption>{label}</figcaption>
      </figure>
    </div>
  );
}
