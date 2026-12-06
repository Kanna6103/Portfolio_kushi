"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 bg-transparent pt-8 pb-6 border-t border-[#1D42F2]/15 font-clash select-none">
      <div className="w-[90%] mx-auto">
        {/* Top Row: Brand | Centered Copyright | Back to Top */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">
          {/* Left: Brand Name */}
          <div className="text-center md:text-left">
            <span className="font-bold text-[#1D42F2] text-base sm:text-lg tracking-wide">
              {PORTFOLIO_DATA.creator.name}
            </span>
          </div>

          {/* Center: Copyright Reserved */}
          <div className="text-center">
            <span className="text-xs sm:text-sm text-zinc-600">
              © 2026 {PORTFOLIO_DATA.creator.name}. All Rights Reserved.
            </span>
          </div>

          {/* Right: Back to Top Button */}
          <div className="flex justify-center md:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#1D42F2] hover:bg-[#C7E72B] text-white hover:text-[#111215] text-xs font-bold tracking-wider uppercase transition-colors duration-300 shadow-xs cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Modern Developer Credit Card */}
        <div className="mt-6 rounded-2xl px-6 sm:px-8 pt-4 pb-2 flex flex-col items-center justify-center gap-2.5 text-center">          <div className="flex flex-wrap items-center justify-center gap-2.5 text-sm sm:text-base text-[#111215]/85 font-medium">
            <span>Designed and developed by</span>
            <a
              href="https://ww-teck.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1D42F2] hover:bg-[#C7E72B] text-[#C7E72B] hover:text-[#111215] font-extrabold text-sm sm:text-base tracking-wide transition-all duration-300 shadow-sm hover:-translate-y-0.5"
            >
              <span>wwteck</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <p className="text-sm sm:text-base text-zinc-600">
            Need a website like this? Click{" "}
            <a
              href="https://ww-teck.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#1D42F2] hover:underline"
            >
              wwteck
            </a>{" "}
            for more info.
          </p>
        </div>
      </div>
    </footer>
  );
}
