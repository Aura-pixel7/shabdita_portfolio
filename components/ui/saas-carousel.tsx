"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { VideoCard } from "@/components/ui/video-card";

export type SaasFilm = {
  title: string;
  /** YouTube ID */
  id: string;
};

/** Time for one film to travel on and the next to reach the centre. */
const SECONDS_PER_FILM = 3;

export function SaasCarousel({ films }: { films: SaasFilm[] }) {
  const count = films.length;
  // Open on the middle film, with its neighbours on both sides
  const middle = Math.floor(count / 2);
  const [active, setActive] = useState(middle);
  // Changing this remounts the films, which puts a playing one back to its thumbnail
  const [round, setRound] = useState(0);

  const root = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLDivElement | null)[]>([]);
  const position = useRef(middle);
  const target = useRef<number | null>(null);
  const hovered = useRef(false);
  const playing = useRef(false);
  const touchX = useRef(0);

  // Where film i sits on the circle: -1 left, 0 centre, 1 right, in between while moving
  const offset = (i: number, at: number) => {
    const half = count / 2;
    return ((((i - at + half) % count) + count) % count) - half;
  };

  const place = (i: number, at: number): React.CSSProperties => {
    const d = offset(i, at);
    const away = Math.min(Math.abs(d), 1);
    return {
      transform: `translateX(${-50 + d * 104}%)`,
      opacity: 1 - 0.5 * away,
      zIndex: Math.round(20 - 10 * away),
    };
  };

  const goTo = (i: number) => {
    target.current = position.current + offset(i, position.current);
  };

  const stopFilm = () => {
    if (!playing.current) return;
    playing.current = false;
    setRound((r) => r + 1);
  };

  useEffect(() => {
    let frame = 0;
    let last = performance.now();
    let visible = false;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Move only while on screen, so visitors arrive on the middle film
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!visible && !document.fullscreenElement) stopFilm();
      },
      { threshold: 0.3 }
    );
    observer.observe(root.current!);

    const tick = (now: number) => {
      const seconds = Math.min((now - last) / 1000, 0.05);
      last = now;
      const held = hovered.current || playing.current;
      // While held, settle on the nearest film so it can be watched
      if (held && target.current === null) target.current = Math.round(position.current);

      if (target.current !== null) {
        const gap = target.current - position.current;
        position.current += gap * Math.min(seconds * 6, 1);
        if (Math.abs(gap) < 0.002) {
          position.current = target.current;
          if (!held) target.current = null;
        }
      } else if (visible && !still) {
        // Steady travel, with no stop between films
        position.current += seconds / SECONDS_PER_FILM;
      }

      slides.current.forEach((el, i) => el && Object.assign(el.style, place(i, position.current)));
      setActive(((Math.round(position.current) % count) + count) % count);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <div>
      <div
        ref={root}
        className="relative overflow-hidden py-6"
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          hovered.current = true;
          target.current = Math.round(position.current);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType !== "mouse" || document.fullscreenElement) return;
          hovered.current = false;
          target.current = null;
          stopFilm();
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) < 40) return;
          stopFilm();
          goTo(active + (dx < 0 ? 1 : -1));
        }}
      >
        {/* Holds the height, since the films themselves are positioned over it */}
        <div className="mx-auto aspect-video w-[74%] md:w-[54%]" />

        {films.map((film, i) => (
          <div
            key={film.id}
            ref={(el) => {
              slides.current[i] = el;
            }}
            data-slide
            className="absolute left-1/2 top-6 w-[74%] md:w-[54%] will-change-transform"
            style={place(i, middle)}
            // A click on a side film brings it to the centre instead of playing it
            onClickCapture={(e) => {
              if (i === active) return;
              e.stopPropagation();
              stopFilm();
              goTo(i);
            }}
          >
            <VideoCard
              key={round}
              video={{ id: film.id, title: film.title, label: "SaaS Animation" }}
              onPlay={() => {
                playing.current = true;
                target.current = position.current + offset(i, position.current);
              }}
            />
          </div>
        ))}
      </div>

      {/* Arrows and dots */}
      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => {
            stopFilm();
            goTo(active - 1);
          }}
          aria-label="Previous SaaS film"
          className="h-11 w-11 rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-black"
          data-cursor-hover
        >
          ←
        </button>
        <div className="flex gap-2">
          {films.map((film, i) => (
            <button
              type="button"
              key={film.id}
              onClick={() => {
                stopFilm();
                goTo(i);
              }}
              aria-label={`Show ${film.title}`}
              className={cn(
                "h-2 rounded-full transition-all duration-500",
                i === active ? "w-6 bg-white" : "w-2 bg-white/20"
              )}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            stopFilm();
            goTo(active + 1);
          }}
          aria-label="Next SaaS film"
          className="h-11 w-11 rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-black"
          data-cursor-hover
        >
          →
        </button>
      </div>
    </div>
  );
}
