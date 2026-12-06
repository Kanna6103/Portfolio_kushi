"use client";

import { useState, useEffect } from "react";
import { motion, PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

interface TestimonialItem {
  id: string;
  quote: string;
  client: string;
  title: string;
  project: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "Riya's visual eye is singular. From the first mood board to final color delivery, the film elevated our campaign far beyond our expectations.",
    client: "Elena Rostova",
    title: "Creative Director, Nordic Atelier",
    project: "Autumn Campaign",
  },
  {
    id: "t2",
    quote:
      "Working with Riya on our commercial was seamless. Fast turnaround, incredible color grading, and an instinctive sense of lighting.",
    client: "Marcus Vance",
    title: "Head of Marketing, Vanguard",
    project: "Chrono Launch",
  },
  {
    id: "t3",
    quote:
      "Riya brings immense technical mastery to short-form content. Our partnership Reel hit 4.5M+ impressions organically with insane conversion.",
    client: "Sofia Chen",
    title: "Partnerships Lead, Apex Network",
    project: "Creator Series",
  },
  {
    id: "t4",
    quote:
      "Every frame felt intentional and kinetic. Our event aftermovie captured the exact energy of the night and drove record sign-ups.",
    client: "Aarav Mehta",
    title: "Founder, Pulse Live Events",
    project: "Fest Aftermovie",
  },
  {
    id: "t5",
    quote:
      "Sharp editorial portraits with effortless direction on set. Riya delivered a complete campaign gallery ahead of schedule.",
    client: "Claire Dubois",
    title: "Brand Editor, Maison Noir",
    project: "Editorial Lookbook",
  },
  {
    id: "t6",
    quote:
      "Our YouTube retention jumped immediately after Riya took over post-production. Crisp pacing, sound design, and storytelling.",
    client: "Kabir Malhotra",
    title: "Host, Studio Unfiltered",
    project: "YouTube Series",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  // Sync visible card count (3 on desktop/tablet >= 768px, 1 on mobile)
  useEffect(() => {
    const updateCount = () => {
      const count = window.innerWidth >= 768 ? 3 : 1;
      setVisibleCount(count);
      setCurrentIndex((prev) =>
        Math.min(prev, Math.max(0, TESTIMONIALS.length - count))
      );
    };
    updateCount();
    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  const maxIndex = Math.max(0, TESTIMONIALS.length - visibleCount);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  // Auto-advance one card at a time unless paused on hover
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, maxIndex]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -50 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  return (
    <section
      id="testimonials"
      className="py-14 md:py-20 bg-transparent select-none overflow-hidden"
    >
      <div className="w-[90%] mx-auto flex flex-col items-center">
        {/* Centered Parallelogram Banner & Description */}
        <div className="mb-10 sm:mb-14 flex flex-col items-center text-center">
          <div className="bg-[#1D42F2] px-8 sm:px-10 py-2 sm:py-2.5 shadow-sm inline-flex items-center justify-center -skew-x-[20deg]">
            <h2 className="font-clash font-extrabold text-white text-base sm:text-lg md:text-xl tracking-wider uppercase skew-x-[20deg]">
              TESTIMONIALS
            </h2>
          </div>
          <h3 className="font-clash font-bold text-[#1D42F2] text-2xl sm:text-3xl md:text-4xl tracking-tight mt-5">
            Trusted by Creators &amp; Brands
          </h3>
          <p className="font-clash font-normal text-black/80 text-sm sm:text-base max-w-2xl leading-relaxed mt-3">
            Words from creative directors, founders, and brand partners I have collaborated with across commercial films, shoots, and high-retention edits.
          </p>
        </div>

        {/* 3-Cards-Per-Row One-by-One Sliding Carousel */}
        <div
          className="w-full relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="w-full overflow-hidden -mx-3 px-0 py-2">
            <motion.div
              animate={{
                x: `-${currentIndex * (100 / visibleCount)}%`,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={handleDragEnd}
              className="flex cursor-grab active:cursor-grabbing"
            >
              {TESTIMONIALS.map((item) => (
                <div
                  key={item.id}
                  style={{ width: `${100 / visibleCount}%` }}
                  className="flex-shrink-0 px-3"
                >
                  <div className="h-full bg-white rounded-3xl border-2 border-[#1D42F2]/15 hover:border-[#1D42F2]/40 p-7 sm:p-8 flex flex-col justify-between transition-colors duration-300">
                    <div>
                      {/* Top Row: Stars */}
                      <div className="flex items-center gap-1 mb-5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-[#FFC107] text-[#FFC107]"
                          />
                        ))}
                      </div>

                      {/* Quote */}
                      <p className="font-clash font-medium text-[#111215] text-sm sm:text-[15px] leading-relaxed mb-6">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>

                    {/* Footer: Client & Project Tag */}
                    <div className="pt-4 border-t border-[#1D42F2]/12 flex flex-col gap-2.5">
                      <div>
                        <p className="font-clash font-bold text-[#1D42F2] text-sm sm:text-base">
                          {item.client}
                        </p>
                        <p className="font-clash font-normal text-zinc-600 text-xs">
                          {item.title}
                        </p>
                      </div>

                      <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#1D42F2] text-[#C7E72B] font-clash font-bold text-[11px] tracking-wide w-fit">
                        {item.project}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom Carousel Controls: Prev / Dots / Next */}
        <div className="mt-8 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-full bg-white hover:bg-[#1D42F2] text-[#1D42F2] hover:text-[#C7E72B] border border-[#1D42F2]/20 shadow-xs flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2.5">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Slide to position ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentIndex
                    ? "w-8 bg-[#1D42F2]"
                    : "w-2.5 bg-[#1D42F2]/25 hover:bg-[#1D42F2]/50"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-full bg-white hover:bg-[#1D42F2] text-[#1D42F2] hover:text-[#C7E72B] border border-[#1D42F2]/20 shadow-xs flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
