"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export type Video = {
  id: string;
  title: string;
  label: string;
  /** YouTube thumbnail name. Defaults to the one that fits the card shape. */
  thumb?: string;
};

interface VideoCardProps {
  video: Video;
  /** Portrait 9:16 for reels, landscape 16:9 for long form. */
  portrait?: boolean;
  /** The large card that spans two columns and two rows. */
  featured?: boolean;
  /** Show only the thumbnail, with no title over it. */
  plain?: boolean;
  /** Called when the visitor starts the film. */
  onPlay?: () => void;
}

export function VideoCard({ video, portrait, featured, plain, onPlay }: VideoCardProps) {
  // The thumbnail is swapped for the YouTube player on first click
  const [playing, setPlaying] = useState(false);
  const thumb = video.thumb ?? (portrait ? "oar2" : "maxresdefault");

  return (
    <div
      className={cn(
        "group relative hover:z-10 overflow-hidden rounded-2xl border border-white/10 bg-white/5",
        "transition-all duration-500 hover:border-white/30 hover:shadow-[0_0_40px_rgba(255,255,255,0.06)]",
        portrait ? "aspect-[9/16]" : "aspect-video",
        // On wide screens the featured card takes its height from the two rows beside it
        featured && "md:col-span-2 md:row-span-2 md:aspect-auto",
        // The whole card grows under the mouse and while it plays (the big one a little less)
        featured ? "hover:scale-[1.03]" : "hover:scale-[1.07]",
        playing && (featured ? "z-10 scale-[1.03]" : "z-10 scale-[1.07]")
      )}
      data-cursor-hover
    >
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 w-full h-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => {
            setPlaying(true);
            onPlay?.();
          }}
          aria-label={`Play ${video.title}`}
          className="absolute inset-0 w-full h-full text-left"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${video.id}/${thumb}.jpg`}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover grayscale brightness-[0.85] transition duration-700 group-hover:grayscale-0 group-hover:brightness-100"
          />
          {!plain && (
          <>
          <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 to-transparent" />
          {featured && (
            <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1 font-nohemi text-[11px] font-semibold uppercase tracking-[0.14em] text-black">
              Featured
            </span>
          )}
          <span className="absolute left-4 right-4 bottom-4">
            <span className="block font-nohemi text-[11px] uppercase tracking-[0.2em] text-white/60">
              {video.label}
            </span>
            <span
              className={cn(
                "block font-harmond font-bold leading-snug text-white",
                featured ? "text-2xl md:text-3xl" : "text-lg"
              )}
            >
              {video.title}
            </span>
          </span>
          </>
          )}
        </button>
      )}
    </div>
  );
}
