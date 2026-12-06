"use client";

import Image from "next/image";
import { Flame, Eye, Heart, ArrowUpRight, Smartphone, Sparkles } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function ContentCreatorReels() {
  return (
    <section id="creator" className="py-12 md:py-16 bg-transparent border-t border-[#1D42F2]/10">
      <div className="w-[90%] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-purple-700 mb-3 bg-purple-50 px-2.5 py-1 rounded-md border border-purple-200">
              <Flame className="w-3.5 h-3.5 text-purple-600" />
              <span>Short-Form & Brand Partnerships</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-950">
              Viral Content & Social Reach
            </h2>
            <p className="text-zinc-600 text-sm sm:text-base mt-2 max-w-xl">
              Producing cinematic, retention-focused 9:16 vertical storytelling for camera manufacturers, creative tech software, and lifestyle brands.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-zinc-200 shadow-sm">
            <div>
              <span className="text-2xl font-bold text-zinc-950">28M+</span>
              <p className="text-[11px] text-zinc-500 font-mono">ORGANIC IMPRESSIONS</p>
            </div>
            <div className="h-8 w-px bg-zinc-200" />
            <div>
              <span className="text-2xl font-bold text-purple-600">8.9%</span>
              <p className="text-[11px] text-zinc-500 font-mono">AVG. ENGAGEMENT RATE</p>
            </div>
          </div>
        </div>

        {/* 4-Column Vertical Phone Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PORTFOLIO_DATA.shorts.map((short) => (
            <div
              key={short.id}
              className="group relative rounded-3xl overflow-hidden bg-zinc-900 shadow-md hover:shadow-xl transition-all duration-300 border border-zinc-200/80 hover:border-purple-400 flex flex-col aspect-[9/16]"
              style={{ position: "relative" }}
            >
              <Image
                src={short.thumbnail}
                alt={short.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/45" />

              {/* Top metadata */}
              <div className="relative p-4 flex items-center justify-between text-white text-xs">
                <span className="text-[10px] uppercase font-mono tracking-wider bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
                  {short.platform}
                </span>
                <span className="text-[10px] font-mono text-purple-300 bg-purple-950/80 backdrop-blur-md px-2 py-0.5 rounded-md border border-purple-500/30">
                  {short.tag}
                </span>
              </div>

              {/* Center Play Icon hint */}
              <div className="relative flex-1 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-purple-600/70 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110 shadow-[0_0_20px_rgba(147,51,234,0.6)]">
                  <Smartphone className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* Bottom statistics & title */}
              <div className="relative p-5 text-white">
                <p className="text-[11px] font-mono text-purple-300 font-semibold">{short.brand}</p>
                <h3 className="font-bold text-sm sm:text-base leading-snug mt-1 group-hover:text-purple-200 transition-colors">
                  {short.title}
                </h3>

                <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-xs font-mono text-zinc-300">
                  <div className="flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5 text-purple-300" />
                    <span>{short.views}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-rose-400" />
                    <span>{short.likes}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
