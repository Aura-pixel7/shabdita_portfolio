"use client";

import React from "react";
import { VideoCard, type Video } from "@/components/ui/video-card";
import { SaasCarousel, type SaasFilm } from "@/components/ui/saas-carousel";
import { AiSpotlight, type AiFilm } from "@/components/ui/ai-spotlight";

// ─── Data ────────────────────────────────────────────────────────────────────

const shortFormVideos: Video[] = [
  { id: "jpZmL-75yvU", title: "Nvidia", label: "Motion Graphics" },
  { id: "caQKqWN0ybQ", title: "DZ!NR Edit", label: "Talking Head" },
  { id: "fBgJxLQryXE", title: "Kinetic Typography", label: "Text Based" },
  { id: "LVT107Kq_8U", title: "Level Up", label: "Brand Ad" },
  { id: "WA7p66UtUrE", title: "Trending Reels", label: "Motion Graphics" },
  { id: "Psom1a1cpzI", title: "Text Based", label: "Text Based" },
  { id: "0c3j-08vStM", title: "E-Waste", label: "Infotainment" },
  { id: "Pk9uM3N0lZI", title: "Hook", label: "Hook" },
];

// The middle film is the one highlighted when the page opens
const saasFilms: SaasFilm[] = [
  { title: "Meta Ad", id: "YHzCxTgQHoM" },
  { title: "ChatGPT", id: "iwI_DO278FM" },
  { title: "YT Music", id: "mZlCeFevjTI" },
];

// Add the YouTube ID when the film is uploaded
const aiFilm: AiFilm = {
  title: "Vox by AI",
  description:
    "I love how a Vox explainer makes you lean in: torn paper, cut-outs, a highlighter landing on just the right line. Even as technology races ahead, Vox holds on to that warm, analog, made-by-hand feel. So I set out to see if AI could help me tell a story that way. This is what came out of that experiment.",
  id: "C622f2WpyAQ",
};

// The first video is shown large as the featured one
const longFormVideos: Video[] = [
  { id: "ai42nZBtAxQ", title: "Leonardo da Vinci", label: "Documentary" },
  { id: "Sf6Qy7afCe8", title: "Podcast Hook", label: "Podcast" },
  { id: "9jBidHT8HtM", title: "Stars", label: "Cinematic", thumb: "hqdefault" },
  { id: "HUzLnW2F6ng", title: "Neuroplasticity", label: "Infotainment" },
  { id: "MBsOlp-jpXc", title: "Ikigai", label: "Motion Graphics" },
  { id: "VThpXoturoY", title: "Attention Hijacking", label: "Marketing" },
];

// ─── Section label + divider helper ───────────────────────────────────────────

function SubSectionHeader({ tag, title }: { tag: string; title: React.ReactNode }) {
  return (
    <div className="mb-10 text-center">
      <span className="font-nohemi text-xs font-medium uppercase tracking-[0.3em] text-white/40">
        {tag}
      </span>
      <div className="mt-3 mb-4 mx-auto w-12 h-px bg-white/15" />
      <h3 className="font-harmond text-3xl md:text-4xl font-bold tracking-tight text-white">
        {title}
      </h3>
    </div>
  );
}

// ─── Main section ──────────────────────────────────────────────────────────────

export function WorksSection() {
  return (
    <section
      id="work"
      className="relative w-full py-32 md:py-48 bg-black"
    >
      {/* Subtle radial gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-white/[0.02] via-transparent to-transparent" />

      <div className="swiss-container relative z-10">

        {/* ── Section header ── */}
        <div className="mb-20 md:mb-28">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="font-nohemi text-xs font-medium uppercase tracking-[0.3em] text-white/40 block mb-4">
                Selected Works
              </span>
              <h2 className="font-harmond text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white">
                Projects
              </h2>
            </div>

            <p className="font-nohemi text-base md:text-lg text-white/50 max-w-md">
              A curated selection of edits that showcase my expertise in
              creating exceptional visual experiences.
            </p>
          </div>

          {/* Divider */}
          <div className="mt-8 h-px bg-gradient-to-r from-white/20 via-white/5 to-transparent" />
        </div>

        {/* ── Short Form ── */}
        <SubSectionHeader tag="Short Form Content" title="Reels & Shorts" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-24 md:mb-32">
          {shortFormVideos.map((video) => (
            <VideoCard key={video.id} video={video} portrait />
          ))}
        </div>

        {/* Separator */}
        <div className="mb-20 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* ── SaaS Animation ── */}
        <SubSectionHeader tag="Product Motion" title="SaaS Animation" />
        <div className="mb-24 md:mb-32">
          <SaasCarousel films={saasFilms} />
        </div>

        {/* Separator */}
        <div className="mb-20 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* ── AI Creations ── */}
        <SubSectionHeader
          tag="Made with AI"
          title={
            <>
              <span className="text-6xl md:text-7xl">Vox</span>
            </>
          }
        />
        <div className="mb-24 md:mb-32">
          <AiSpotlight film={aiFilm} />
        </div>

        {/* Separator */}
        <div className="mb-20 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* ── Long Form ── */}
        <SubSectionHeader tag="Long Form Content" title="Long Form Videos" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {longFormVideos.map((video, i) => (
            <VideoCard key={video.id} video={video} featured={i === 0} />
          ))}
        </div>

      </div>
    </section>
  );
}
