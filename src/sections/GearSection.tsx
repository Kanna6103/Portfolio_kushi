"use client";

import { Camera, Film, Monitor, Disc, Sparkles } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function GearSection() {
  return (
    <section id="gear" className="py-12 md:py-16 bg-transparent border-t border-[#1D42F2]/10">
      <div className="w-[90%] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-purple-700 mb-3 bg-purple-50 px-2.5 py-1 rounded-md border border-purple-200">
              <Camera className="w-3.5 h-3.5 text-purple-600" />
              <span>Production Infrastructure</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-950">
              The Gear & Post Suite
            </h2>
            <p className="text-zinc-600 text-sm sm:text-base mt-2 max-w-xl">
              Industry-standard cinema cameras, medium-format optics, and hardware color grading decks calibrated for commercial delivery.
            </p>
          </div>
          <div className="text-right hidden sm:block">
            <span className="text-xs font-mono text-zinc-500">STATUS</span>
            <p className="text-sm font-semibold text-emerald-600 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Fully Insured Worldwide Production Kit
            </p>
          </div>
        </div>

        {/* 3 Categories: Cameras, Lenses, Post Suite */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Cameras */}
          <div className="p-6 rounded-3xl bg-white border border-zinc-200 hover:border-purple-300 shadow-sm hover:shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-xl bg-purple-50 text-purple-700 border border-purple-200">
                  <Film className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-zinc-950 text-base">Cinema Bodies</h3>
              </div>
              <div className="space-y-4">
                {PORTFOLIO_DATA.gear.cameras.map((cam, idx) => (
                  <div key={idx} className="pb-3 border-b border-zinc-100 last:border-0 last:pb-0">
                    <p className="font-semibold text-zinc-900 text-xs sm:text-sm">{cam.name}</p>
                    <p className="text-[11px] font-mono text-purple-600 mt-0.5">{cam.role}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-zinc-100 text-[10px] font-mono text-zinc-500">
              4K 120P • 16-BIT RAW OUTPUT
            </div>
          </div>

          {/* Lenses */}
          <div className="p-6 rounded-3xl bg-white border border-zinc-200 hover:border-purple-300 shadow-sm hover:shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-xl bg-purple-50 text-purple-700 border border-purple-200">
                  <Disc className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-zinc-950 text-base">Optics & Glass</h3>
              </div>
              <div className="space-y-4">
                {PORTFOLIO_DATA.gear.lenses.map((lens, idx) => (
                  <div key={idx} className="pb-3 border-b border-zinc-100 last:border-0 last:pb-0">
                    <p className="font-semibold text-zinc-900 text-xs sm:text-sm">{lens.name}</p>
                    <p className="text-[11px] font-mono text-purple-600 mt-0.5">{lens.role}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-zinc-100 text-[10px] font-mono text-zinc-500">
              ANAMORPHIC & G-MASTER CINEMA GLASS
            </div>
          </div>

          {/* Post Suite */}
          <div className="p-6 rounded-3xl bg-white border border-zinc-200 hover:border-purple-300 shadow-sm hover:shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-xl bg-purple-50 text-purple-700 border border-purple-200">
                  <Monitor className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-zinc-950 text-base">Grading & Editing Suite</h3>
              </div>
              <div className="space-y-4">
                {PORTFOLIO_DATA.gear.postSuite.map((post, idx) => (
                  <div key={idx} className="pb-3 border-b border-zinc-100 last:border-0 last:pb-0">
                    <p className="font-semibold text-zinc-900 text-xs sm:text-sm">{post.name}</p>
                    <p className="text-[11px] font-mono text-purple-600 mt-0.5">{post.role}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-zinc-100 text-[10px] font-mono text-zinc-500">
              DCI-P3 & REC.709 CALIBRATED PIPELINE
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
