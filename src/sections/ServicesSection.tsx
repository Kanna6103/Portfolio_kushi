"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  MotionValue,
} from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  highlights: string[];
  polaroids: string[];
}

const photos = PORTFOLIO_DATA.photos;

const SERVICES: ServiceItem[] = [
  {
    id: "photography",
    title: "Photography",
    shortDesc:
      "I help brands and creators stand out through cinematic photography.",
    highlights: [
      "Modern Photography",
      "Studio Photography",
      "Motion Photography",
    ],
    polaroids: [
      photos[1].image,
      photos[4].image,
      photos[5].image,
      photos[7].image,
    ],
  },
  {
    id: "videography",
    title: "Videography",
    shortDesc:
      "I help brands and creators stand out through cinematic videography.",
    highlights: [
      "Commercial Brand Films",
      "Event Aftermovies",
      "Anamorphic Storytelling",
    ],
    polaroids: [
      photos[0].image,
      photos[2].image,
      photos[3].image,
      photos[6].image,
    ],
  },
  {
    id: "video-editing",
    title: "Video Editing",
    shortDesc:
      "I craft high-retention edits, seamless transitions, and dynamic pacing.",
    highlights: [
      "Reels & Short-Form Cuts",
      "YouTube Long-Form Edits",
      "Color Grading & SFX",
    ],
    polaroids: [
      photos[3].image,
      photos[6].image,
      photos[0].image,
      photos[1].image,
    ],
  },
  {
    id: "freelancing",
    title: "Freelancing",
    shortDesc:
      "End-to-end creative partnerships for agencies, startups, and creators.",
    highlights: [
      "Monthly Content Retainers",
      "Campaign Creative Direction",
      "Fast Turnaround Delivery",
    ],
    polaroids: [
      photos[2].image,
      photos[5].image,
      photos[7].image,
      photos[4].image,
    ],
  },
];

// Left Page: Dot-Grid Sketchbook Page with Blue Ribbon Title + 4 Taped Polaroids
function ServiceLeftPage({ service }: { service: ServiceItem }) {
  const polaroidTransforms = [
    "mt-2 -rotate-3",
    "mt-12 rotate-2",
    "mt-0 -rotate-2",
    "mt-10 rotate-3",
  ];

  return (
    <div
      className="relative flex flex-col items-center justify-between h-full py-7 sm:py-9 pl-6 sm:pl-8 pr-10 sm:pr-14 bg-[#FFFDF7] rounded-l-2xl rounded-r-lg overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(rgba(29, 66, 242, 0.14) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      {/* Inner Center Spine Gutter Shadow */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/[0.08] to-transparent" />

      {/* Blue Swallowtail Ribbon Title */}
      <div
        className="relative z-10 bg-[#1D42F2] px-10 sm:px-14 py-2 shadow-xs flex items-center justify-center mb-5"
        style={{
          clipPath:
            "polygon(0 0, 100% 0, calc(100% - 14px) 50%, 100% 100%, 0 100%, 14px 50%)",
        }}
      >
        <h3 className="font-clash font-bold text-white text-lg sm:text-xl tracking-wide">
          {service.title}
        </h3>
      </div>

      {/* 4 Staggered Polaroid Frames with Masking Tape */}
      <div className="relative z-10 w-full grid grid-cols-4 gap-2.5 sm:gap-3.5 items-start flex-1 pt-2 pb-2">
        {service.polaroids.map((src, idx) => (
          <div
            key={`${service.id}-pol-${idx}`}
            className={`relative bg-white p-1.5 sm:p-2 pb-5 sm:pb-6 rounded-[2px] border border-zinc-200/80 shadow-[0_8px_18px_rgba(0,0,0,0.14)] transition-transform duration-300 hover:scale-105 hover:rotate-0 hover:z-10 ${polaroidTransforms[idx]}`}
          >
            {/* Translucent Masking Tape Strip */}
            <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-3 bg-[#FDE68A]/75 border border-amber-300/40 rotate-1 shadow-2xs pointer-events-none z-10" />
            <div className="relative w-full aspect-[4/5] bg-[#111215] overflow-hidden">
              <Image
                src={src}
                alt={`${service.title} sample ${idx + 1}`}
                fill
                className="object-cover"
                sizes="120px"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Right Page: Ruled Notebook Paper with Margin Line + Bullet Points + CTA
function ServiceRightPage({ service }: { service: ServiceItem }) {
  return (
    <div
      className="relative flex flex-col items-center justify-between h-full py-8 sm:py-10 pl-10 sm:pl-14 pr-6 sm:pr-10 bg-[#FFFDF7] rounded-r-2xl rounded-l-lg overflow-hidden"
      style={{
        backgroundImage:
          "repeating-linear-gradient(to bottom, transparent 0px, transparent 27px, rgba(29, 66, 242, 0.11) 27px, rgba(29, 66, 242, 0.11) 28px)",
        backgroundPosition: "0 14px",
      }}
    >
      {/* Inner Center Spine Gutter Shadow */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/[0.08] to-transparent" />

      {/* Classic Vertical Notebook Margin Line */}
      <div className="pointer-events-none absolute inset-y-0 left-11 sm:left-14 w-[1.5px] bg-rose-400/35" />

      <div className="relative z-10 w-full flex flex-col items-center my-auto">
        {/* Short Description */}
        <p className="font-clash font-semibold text-[#111215] text-sm sm:text-base text-center leading-relaxed max-w-sm mb-7">
          {service.shortDesc}
        </p>

        {/* Highlights List with Bullet Points */}
        <ul className="w-full max-w-[260px] mx-auto space-y-3.5 font-clash font-bold text-[#111215] text-sm sm:text-[15px] text-left mb-8">
          {service.highlights.map((item) => (
            <li key={item} className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#1D42F2] flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Lime Green CTA Button */}
      <a
        href="#contact"
        className="relative z-10 inline-flex items-center justify-center px-8 py-2.5 rounded-full bg-[#C7E72B] hover:bg-[#1D42F2] text-[#111215] hover:text-white font-clash font-bold text-xs sm:text-sm tracking-wide transition-colors duration-300 shadow-xs"
      >
        More Details
      </a>
    </div>
  );
}

interface FlippingSheetProps {
  frontService: ServiceItem;
  backService: ServiceItem;
  progress: MotionValue<number>;
  range: [number, number];
  sheetIndex: number;
}

function FlippingSheet({
  frontService,
  backService,
  progress,
  range,
  sheetIndex,
}: FlippingSheetProps) {
  const rotateY = useTransform(progress, range, [0, -180]);
  const [zIndex, setZIndex] = useState(30 - sheetIndex);

  useMotionValueEvent(rotateY, "change", (latest) => {
    setZIndex(latest > -90 ? 30 - sheetIndex : 10 + sheetIndex);
  });

  return (
    <motion.div
      style={{
        rotateY,
        zIndex,
        transformOrigin: "-6px center",
        transformStyle: "preserve-3d",
      }}
      className="absolute top-0 bottom-0 left-[calc(50%+6px)] right-0"
    >
      {/* Front Face (Right Page of Current Service) */}
      <div
        style={{ backfaceVisibility: "hidden" }}
        className="absolute inset-0 rounded-r-2xl rounded-l-lg shadow-[3px_3px_0_#d4d4d8,0_12px_30px_rgba(30,34,61,0.1)] border border-[#1E223D]/15"
      >
        <ServiceRightPage service={frontService} />
      </div>

      {/* Back Face (Left Page of Next Service) */}
      <div
        style={{
          backfaceVisibility: "hidden",
          transform: "rotateY(180deg)",
        }}
        className="absolute inset-0 rounded-l-2xl rounded-r-lg shadow-[-3px_3px_0_#d4d4d8,0_12px_30px_rgba(30,34,61,0.1)] border border-[#1E223D]/15"
      >
        <ServiceLeftPage service={backService} />
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobilePageIndex, setMobilePageIndex] = useState(0);

  // Scroll runway across 4 services
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
    restDelta: 0.001,
  });

  // Sync active indicator dot with scroll progress
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.25) setActiveIndex(0);
    else if (latest < 0.52) setActiveIndex(1);
    else if (latest < 0.78) setActiveIndex(2);
    else setActiveIndex(3);
  });

  // Scroll smoothly to a specific service spread when clicking dots/arrows
  const scrollToService = (targetIdx: number) => {
    if (!sectionRef.current) return;
    const sectionTop =
      sectionRef.current.getBoundingClientRect().top + window.scrollY;
    const maxScroll = Math.max(
      sectionRef.current.offsetHeight - window.innerHeight,
      0
    );
    const ratios = [0, 0.38, 0.66, 1];
    const targetY = sectionTop + maxScroll * ratios[targetIdx];
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative bg-transparent select-none md:h-[320vh]"
    >
      {/* Sticky Viewport Container on Desktop */}
      <div className="md:sticky md:top-0 md:h-screen flex flex-col justify-center py-12 md:py-16">
        <div className="w-[90%] max-w-5xl mx-auto flex flex-col items-center">
          {/* Centered Parallelogram Banner & Description */}
          <div className="mb-8 sm:mb-10 flex flex-col items-center text-center">
            <div className="bg-[#1D42F2] px-8 sm:px-10 py-2 sm:py-2.5 shadow-sm inline-flex items-center justify-center -skew-x-[20deg]">
              <h2 className="font-clash font-extrabold text-white text-base sm:text-lg md:text-xl tracking-wider uppercase skew-x-[20deg]">
                SERVICES
              </h2>
            </div>
            <h3 className="font-clash font-bold text-[#1D42F2] text-2xl sm:text-3xl md:text-4xl tracking-tight mt-5">
              What I Bring to Your Brand
            </h3>
            <p className="font-clash font-normal text-black text-sm sm:text-base max-w-2xl leading-relaxed mt-3">
              I help brands and creators stand out through cinematic videography, sharp photography, high-retention edits, and strategy-driven content.
            </p>
          </div>

          {/* ——— DESKTOP: SCROLL-DRIVEN 3D SPIRAL NOTEBOOK (4 SERVICES) ——— */}
          <div
            className="hidden md:block w-full relative bg-[#1E223D] p-2.5 sm:p-3.5 rounded-[26px] shadow-[0_22px_55px_rgba(30,34,61,0.22)]"
            style={{ perspective: "2200px" }}
          >
            <div className="relative w-full grid grid-cols-2 gap-3 min-h-[370px]">
              {/* Base Left Page (Service 1: Photography) */}
              <div className="rounded-l-2xl rounded-r-lg shadow-[-3px_3px_0_#d4d4d8] border border-[#1E223D]/15 min-h-[370px]">
                <ServiceLeftPage service={SERVICES[0]} />
              </div>

              {/* Base Right Page (Service 4: Freelancing) */}
              <div className="rounded-r-2xl rounded-l-lg shadow-[3px_3px_0_#d4d4d8] border border-[#1E223D]/15 min-h-[370px]">
                <ServiceRightPage service={SERVICES[3]} />
              </div>

              {/* 3 Flipping Page Sheets for 4 Services */}
              <FlippingSheet
                frontService={SERVICES[0]}
                backService={SERVICES[1]}
                progress={smoothProgress}
                range={[0.12, 0.36]}
                sheetIndex={0}
              />
              <FlippingSheet
                frontService={SERVICES[1]}
                backService={SERVICES[2]}
                progress={smoothProgress}
                range={[0.4, 0.64]}
                sheetIndex={1}
              />
              <FlippingSheet
                frontService={SERVICES[2]}
                backService={SERVICES[3]}
                progress={smoothProgress}
                range={[0.68, 0.92]}
                sheetIndex={2}
              />

              {/* Center 5 Metallic Spiral Binding Rings */}
              <div
                className="flex flex-col justify-between items-center pointer-events-none absolute left-1/2 -translate-x-1/2 top-10 bottom-10 z-40 w-24"
                aria-hidden="true"
              >
                {[0, 1, 2, 3, 4].map((ring) => (
                  <div
                    key={ring}
                    className="relative w-24 h-10 flex items-center justify-between px-1.5"
                  >
                    <span className="w-4.5 h-4.5 rounded-full bg-[#1E223D]/85 ring-2 ring-white shadow-inner" />
                    <span className="w-4.5 h-4.5 rounded-full bg-[#1E223D]/85 ring-2 ring-white shadow-inner" />
                    <svg
                      viewBox="0 0 96 40"
                      className="absolute inset-0 w-full h-full overflow-visible drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]"
                      fill="none"
                    >
                      <path
                        d="M 16 20 C 26 1, 70 1, 80 20"
                        stroke="#27272a"
                        strokeWidth="6.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 22 14 C 32 4, 64 4, 74 14"
                        stroke="#71717a"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ——— MOBILE: STACKED BOOK CARD WITH CONTROLS ——— */}
          <div className="md:hidden w-full space-y-4">
            <div className="rounded-3xl shadow-[0_12px_34px_rgba(30,34,61,0.08)] border border-[#1E223D]/10 overflow-hidden">
              <ServiceLeftPage service={SERVICES[mobilePageIndex]} />
              <div className="border-t border-[#1E223D]/10">
                <ServiceRightPage service={SERVICES[mobilePageIndex]} />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setMobilePageIndex(
                    (mobilePageIndex - 1 + SERVICES.length) % SERVICES.length
                  )
                }
                aria-label="Previous service page"
                className="w-9 h-9 rounded-full bg-white hover:bg-[#1D42F2] text-[#1D42F2] hover:text-[#C7E72B] border border-[#1D42F2]/15 shadow-xs flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                {SERVICES.map((service, idx) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setMobilePageIndex(idx)}
                    aria-label={`View ${service.title}`}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === mobilePageIndex
                        ? "w-7 bg-[#1D42F2]"
                        : "w-2.5 bg-[#1D42F2]/25"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  setMobilePageIndex((mobilePageIndex + 1) % SERVICES.length)
                }
                aria-label="Next service page"
                className="w-9 h-9 rounded-full bg-white hover:bg-[#1D42F2] text-[#1D42F2] hover:text-[#C7E72B] border border-[#1D42F2]/15 shadow-xs flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
