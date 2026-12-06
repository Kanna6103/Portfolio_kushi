"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { Sliders, Sparkles, CheckCircle2, SplitSquareVertical } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function BeforeAfterColorGrade() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100);
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  return (
    <section id="color-grading" className="py-12 md:py-16 bg-transparent border-t border-[#1D42F2]/10">
      <div className="w-[90%] mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-purple-700 mb-3 bg-purple-50 px-3 py-1 rounded-md border border-purple-200">
            <Sliders className="w-3.5 h-3.5 text-purple-600" />
            <span>Post-Production & Color Science</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-950">
            DaVinci Resolve Color Grading
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base mt-3 leading-relaxed">
            Transforming flat log sensors into emotionally resonant cinema. Drag the slider to inspect the raw camera capture against the finished film-emulated master grade.
          </p>
        </div>

        {/* Interactive Comparison Component */}
        <div className="relative max-w-5xl mx-auto">
          <div
            ref={containerRef}
            className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.1)] border border-zinc-300 cursor-ew-resize select-none bg-black"
            style={{ position: "relative" }}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
          >
            {/* Graded Image */}
            <Image
              src={PORTFOLIO_DATA.colorGradeDemo.gradedImage}
              alt="Final Graded Master"
              fill
              className="object-cover pointer-events-none"
              priority
            />

            {/* RAW Image */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ width: `${sliderPosition}%`, position: "absolute" }}
            >
              <div className="relative w-full h-full" style={{ position: "relative" }}>
                <Image
                  src={PORTFOLIO_DATA.colorGradeDemo.rawImage}
                  alt="Raw Log Sensor Capture"
                  fill
                  className="object-cover saturate-[0.35] brightness-110 contrast-75 pointer-events-none"
                />
              </div>
            </div>

            {/* Labels */}
            <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md text-white text-[11px] font-mono px-3 py-1.5 rounded-full pointer-events-none z-10 border border-white/20">
              <span className="text-zinc-300">INPUT:</span> S-Log3 / RAW LOG
            </div>
            <div className="absolute top-4 right-4 bg-purple-600/90 backdrop-blur-md text-white text-[11px] font-mono px-3 py-1.5 rounded-full pointer-events-none z-10 shadow-lg border border-purple-400/30">
              <span className="text-purple-200">MASTER:</span> Kodak 2383 ACES Grade
            </div>

            {/* Divider Line */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.8)] z-20 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-zinc-900 shadow-2xl flex items-center justify-center border-2 border-purple-600">
                <SplitSquareVertical className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-zinc-500 mt-3 font-mono">
            ↔ Drag or swipe horizontally anywhere across the frame to compare
          </p>

          {/* Technical Specs & Workflow breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <div className="p-5 rounded-2xl bg-[#fbfaff] border border-zinc-200 shadow-sm">
              <div className="flex items-center gap-2 text-purple-700 text-xs font-bold font-mono uppercase mb-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600" />
                <span>ACEScc Color Pipeline</span>
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Color-managed workflow ensuring zero highlight clipping, seamless multi-camera matching (Sony, ARRI, RED), and broadcast Rec.709 perfection.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#fbfaff] border border-zinc-200 shadow-sm">
              <div className="flex items-center gap-2 text-purple-700 text-xs font-bold font-mono uppercase mb-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600" />
                <span>Film Emulation & Grain</span>
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Analog warmth scanned from real 35mm print stock with halation simulation, subtle gate weave, and organic grain responsive to shadows.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#fbfaff] border border-zinc-200 shadow-sm">
              <div className="flex items-center gap-2 text-purple-700 text-xs font-bold font-mono uppercase mb-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600" />
                <span>Colorist Suite Ready</span>
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Finished on hardware grading panels with calibrated 10-bit monitoring. Available for remote supervision via Frame.io or Streambox.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
