"use client";

import Image from "next/image";
import { Download } from "lucide-react";

interface AboutSectionProps {
  onOpenVideo?: (url: string, title: string) => void;
}

export default function AboutSection({ onOpenVideo }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative z-20 w-full bg-transparent py-10 sm:py-12 md:py-14 overflow-hidden select-none"
    >
      {/* 90% Width Main Wrapper Centered in Viewport */}
      <div className="w-[90%] mx-auto flex justify-center items-center">
        {/* Responsive Grid: Mobile (Title/Head -> Image -> Desc), Desktop (Image Left | Content Right) */}
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-[auto_1fr] items-center gap-y-8 lg:gap-y-0 lg:gap-x-28 xl:gap-x-36">
          {/* ——— 1. TITLE & HEADING ——— */}
          <div className="order-1 lg:col-start-2 lg:row-start-1 lg:self-end max-w-xl flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="bg-[#1D42F2] px-8 sm:px-10 py-2 sm:py-2.5 mb-5 shadow-sm inline-flex items-center justify-center -skew-x-[20deg]">
              <h2 className="font-clash font-extrabold text-white text-base sm:text-lg md:text-xl tracking-wider uppercase skew-x-[20deg]">
                ABOUT ME
              </h2>
            </div>

            <h3 className="font-clash font-bold text-[#1D42F2] text-2xl sm:text-3xl tracking-tight mb-2">
              Hi, I&rsquo;m Kushi!
            </h3>
            <p className="font-clash font-semibold text-black/80 text-xs sm:text-sm md:text-base tracking-wide lg:mb-4">
              Video Editor | Content Creator | Social Media Enthusiast
            </p>
          </div>

          {/* ——— 2. OVERLAPPING PHOTO CARDS ——— */}
          <div className="order-2 lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:self-center flex-shrink-0 flex justify-center pb-8 pr-6 sm:pb-10 sm:pr-8 lg:pb-0">
            <div className="relative w-64 sm:w-72 md:w-80 aspect-[3/4]">
              {/* Card 1: Main Portrait Card */}
              <div className="relative w-full h-full rounded-sm bg-[#D9D9D9] overflow-hidden shadow-[0_10px_30px_rgba(30,34,61,0.12)]">
                <Image
                  src="/about-portrait.png"
                  alt="Riya Sharma - Visual Creator"
                  fill
                  priority
                  className="object-cover object-top filter grayscale contrast-105 opacity-90 hover:opacity-100 transition-opacity"
                  sizes="(max-width: 768px) 280px, 320px"
                />
              </div>

              {/* Card 2: Secondary Overlapping Card */}
              <div className="absolute -bottom-6 -right-6 sm:-bottom-8 sm:-right-8 w-36 sm:w-44 md:w-48 aspect-[3/4] bg-[#D9D9D9] border-4 sm:border-[6px] border-[#fff] overflow-hidden shadow-[0_15px_35px_rgba(30,34,61,0.18)] z-10">
                <Image
                  src="/hero-img1.png"
                  alt="Riya Sharma - Creator in Action"
                  fill
                  className="object-cover object-center filter grayscale contrast-105 opacity-90 hover:opacity-100 transition-opacity"
                  sizes="(max-width: 768px) 160px, 200px"
                />
              </div>
            </div>
          </div>

          {/* ——— 3. DESCRIPTION, EDUCATION & RESUME ——— */}
          <div className="order-3 lg:col-start-2 lg:row-start-2 lg:self-start max-w-xl mx-auto lg:mx-0 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Paragraph 1 */}
            <p className="font-clash font-medium text-black text-md sm:text-md md:text-lg lg:text-xl leading-relaxed mb-4">
              A video editor with 5+ years of experience and a content creator with 8+ years of experience, specialising in short-form and long-form video content, social media edits and branded visuals.
            </p>

            {/* Paragraph 2 */}
            <p className="font-clash font-medium text-black text-md sm:text-md md:text-lg lg:text-xl leading-relaxed mb-8">
              I turn raw footage into engaging, well-crafted content through creative editing, visual storytelling and trend-aware execution.
            </p>

            {/* Education & Work Experience Details */}
            <div className="space-y-4 pt-4 border-t border-[#1D42F2]/55 w-full text-xs sm:text-sm">
              <div>
                <p className="font-clash font-bold text-[#1D42F2] tracking-[1px]">
                  B.Sc. in Psychology
                </p>
                <p className="font-clash font-medium text-black text-xs sm:text-sm mt-0.5">
                  Marudhar Kesari Jain College for Women – Vaniyambadi (2021 - 2024)
                </p>
              </div>

              <div>
                <p className="font-clash font-bold text-[#1D42F2] tracking-[1px]">
                  Work Experience — AHIRU (Social Media Agency)
                </p>
                <p className="font-clash font-medium text-black text-xs sm:text-sm mt-0.5">
                  Nov 2024 - Oct 2026
                </p>
              </div>

              <div>
                <p className="font-clash font-bold text-[#1D42F2] tracking-[1px]">
                  Content Creation [Instagram &amp; YouTube]
                </p>
                <p className="font-clash font-medium text-black text-xs sm:text-sm mt-0.5">
                  Personal Platform (2016 - Present)
                </p>
              </div>
            </div>

            {/* Download Resume Button */}
            <div className="pt-6 w-full flex justify-center lg:justify-start">
              <a
                href="/resume.pdf"
                download="Riya_Sharma_Resume.pdf"
                className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full hover:bg-[#1D42F2] bg-[#C7E72B] hover:text-white text-black font-clash font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 hover:shadow-[0_3px_30px_#1D42F2] hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Download Resume</span>
                <Download className="w-4 h-4 sm:w-4.5 sm:h-4.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
