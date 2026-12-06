"use client";

import { useState } from "react";
import Image from "next/image";
import { Film, Play, Clock, Sparkles } from "lucide-react";
import { PORTFOLIO_DATA, VideoItem } from "@/data/portfolio";

interface VideoShowcaseProps {
  onOpenVideo: (url: string, title: string) => void;
}

export default function VideoShowcase({ onOpenVideo }: VideoShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Commercial", "Music Video", "Documentary"];

  const filteredVideos =
    selectedCategory === "All"
      ? PORTFOLIO_DATA.videos
      : PORTFOLIO_DATA.videos.filter((v) => v.category === selectedCategory);

  return (
    <section id="films" className="py-12 md:py-16 bg-transparent border-t border-[#1D42F2]/10">
      <div className="w-[90%] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-purple-700 mb-3 bg-purple-50 px-2.5 py-1 rounded-md border border-purple-200">
              <Film className="w-3.5 h-3.5 text-purple-600" />
              <span>Cinematography & Directing</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-950">
              Selected Commercial Films
            </h2>
            <p className="text-zinc-600 text-sm sm:text-base mt-2 max-w-xl">
              Directed and shot for visionary commercial clients, record labels, and broadcast networks. Powered by cinema cameras, anamorphic glass, and bespoke color workflows.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-zinc-100 p-1.5 rounded-2xl border border-zinc-200 shadow-sm">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-purple-600 text-white shadow-[0_4px_12px_rgba(147,51,234,0.3)]"
                    : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/70"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredVideos.map((video) => (
            <div
              key={video.id}
              className="group rounded-3xl overflow-hidden bg-white border border-zinc-200 hover:border-purple-300 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Thumbnail Container */}
              <div
                className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-900"
                style={{ position: "relative" }}
              >
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />

                {/* Duration Badge */}
                <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-black/75 backdrop-blur-md text-white text-[11px] font-mono px-2.5 py-1 rounded-full border border-white/20">
                  <Clock className="w-3 h-3 text-purple-300" />
                  <span>{video.duration}</span>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-purple-600/90 backdrop-blur-md text-white text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full font-semibold border border-purple-400/30">
                  {video.category}
                </div>

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    onClick={() => onOpenVideo(video.videoUrl, video.title)}
                    className="w-16 h-16 rounded-full bg-purple-600 text-white flex items-center justify-center shadow-[0_4px_25px_rgba(147,51,234,0.5)] group-hover:scale-110 transition-transform duration-300 hover:bg-purple-700"
                    aria-label={`Watch ${video.title}`}
                  >
                    <Play className="w-6 h-6 fill-current ml-1" />
                  </button>
                </div>
              </div>

              {/* Video Info */}
              <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                <div>
                  <div className="flex items-center justify-between text-xs text-purple-700 mb-2 font-mono font-semibold">
                    <span>{video.client}</span>
                    <span>{video.year}</span>
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 group-hover:text-purple-600 transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 mt-2 leading-relaxed">
                    {video.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between">
                  <span className="text-xs font-mono text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md border border-purple-200">
                    ROLE: {video.role}
                  </span>
                  <button
                    onClick={() => onOpenVideo(video.videoUrl, video.title)}
                    className="text-xs font-semibold uppercase tracking-wider text-purple-600 hover:text-purple-800 flex items-center gap-1"
                  >
                    <span>Watch Film</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
