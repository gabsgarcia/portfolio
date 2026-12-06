"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * A project card's picture: a real screenshot of the site, and a short clip that plays over it
 * only while the card is "in focus" (mouse over it on a computer, in the middle of the screen
 * on a phone). Only one card moves at a time, and the clip downloads only then.
 * Visitors who ask for less motion only see the picture.
 */
export function CardMedia({ image, clip }: { image: string; clip?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);
  const [showing, setShowing] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!clip || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const card = el.closest(".card") ?? el;
      const on = () => setActive(true);
      const off = () => setActive(false);
      card.addEventListener("pointerenter", on);
      card.addEventListener("pointerleave", off);
      card.addEventListener("focusin", on);
      card.addEventListener("focusout", off);
      return () => {
        card.removeEventListener("pointerenter", on);
        card.removeEventListener("pointerleave", off);
        card.removeEventListener("focusin", on);
        card.removeEventListener("focusout", off);
      };
    }

    // Touch screens: only the card crossing the middle band of the screen plays.
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "-42% 0px -42% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [clip]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (active) {
      // Sources are added the first time only, so nothing downloads before then.
      if (clip && !v.querySelector("source")) {
        for (const [ext, type] of [["webm", "video/webm"], ["mp4", "video/mp4"]]) {
          const source = document.createElement("source");
          source.src = `${clip}.${ext}`;
          source.type = type;
          v.append(source);
        }
        v.load();
      }
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [active, clip]);

  return (
    <div ref={box} className={`card-shot${showing && active ? " card-shot--playing" : ""}`}>
      <Image src={image} alt="" width={2400} height={1500} sizes="(min-width: 1100px) 640px, (min-width: 720px) 48vw, 92vw" />
      {clip && (
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setShowing(true)}
          onPause={() => setShowing(false)}
        />
      )}
    </div>
  );
}
