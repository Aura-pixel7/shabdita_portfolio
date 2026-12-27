"use client";

import React from "react";
import { VideoCard } from "@/components/ui/video-card";

export type AiFilm = {
  title: string;
  description: string;
  /** YouTube ID. Leave empty to show the placeholder card. */
  id: string;
};

/** Video on the left, what it is on the right. */
export function AiSpotlight({ film }: { film: AiFilm }) {
  return (
    <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[3fr_2fr] md:gap-12">
      {film.id ? (
        <VideoCard video={{ id: film.id, title: film.title, label: "AI Creation" }} plain />
      ) : (
        <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-dashed border-[#2c3a55] bg-gradient-to-br from-[#101828] to-[#08080a]">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 pl-1 text-xl text-white/60">
            ▶
          </span>
        </div>
      )}

      <p className="text-center md:text-left font-nohemi text-base md:text-xl leading-relaxed md:leading-relaxed text-white/60">
        {film.description}
      </p>
    </div>
  );
}
