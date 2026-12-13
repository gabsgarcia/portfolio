"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  base: string; // e.g. /cases/kissa/folhas or /cases/kissa/folhas-en
  device: "desktop" | "phone" | "panel";
  aspect?: string; // the video's own "w / h" when it isn't the default
  caption: string;
  labels: { play: string; pause: string };
};

/**
 * A short muted loop that only downloads when it scrolls into view.
 * Until then (and for visitors who ask for less motion) only the poster shows;
 * they can still press play. Always pausable, so nothing moves against the visitor's will.
 */
export function CaseClip({ base, device, aspect, caption, labels }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const userPaused = useRef(false);
  const wantPlay = useRef(false);

  // Sources are added only once the clip is near the screen; the element has to reload to see them.
  useEffect(() => {
    const video = ref.current;
    if (!loaded || !video) return;
    video.load();
    if (wantPlay.current) video.play().catch(() => {});
  }, [loaded]);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Download a little before it shows up, so it is ready...
    const loader = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoaded(true);
          loader.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );
    // ...but only play once most of it is on screen, so the visitor sees it from the start.
    const player = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          wantPlay.current = !still && !userPaused.current;
          setLoaded(true);
          if (wantPlay.current && video.currentSrc) video.play().catch(() => {});
        } else {
          wantPlay.current = false;
          if (!video.paused) video.pause();
        }
      },
      { threshold: 0.6 },
    );
    loader.observe(video);
    player.observe(video);
    return () => {
      loader.disconnect();
      player.disconnect();
    };
  }, []);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      wantPlay.current = true;
      if (loaded) video.play().catch(() => {});
      else setLoaded(true);
    } else {
      userPaused.current = true;
      video.pause();
    }
  }

  return (
    <figure className={`case-clip case-clip--${device}`}>
      <div className="case-clip__frame">
        <video
          ref={ref}
          muted
          loop
          playsInline
          preload="none"
          poster={`${base}-poster.webp`}
          aria-label={caption}
          style={aspect ? { aspectRatio: aspect } : undefined}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          {loaded && (
            <>
              <source src={`${base}.webm`} type="video/webm" />
              <source src={`${base}.mp4`} type="video/mp4" />
            </>
          )}
        </video>
        <button type="button" className="case-clip__toggle" onClick={toggle} aria-label={playing ? labels.pause : labels.play}>
          {playing ? (
            <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="3" width="3" height="10" rx="1" /><rect x="9" y="3" width="3" height="10" rx="1" /></svg>
          ) : (
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5v9a.5.5 0 0 0 .77.42l7-4.5a.5.5 0 0 0 0-.84l-7-4.5A.5.5 0 0 0 5 3.5Z" /></svg>
          )}
        </button>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
