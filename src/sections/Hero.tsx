"use client";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full bg-transparent flex flex-col justify-center items-center pt-32 sm:pt-36 md:pt-40 pb-8 sm:pb-6 overflow-hidden select-none"
    >
      <div className="flex flex-col items-center w-[90%] mx-auto">
        {/* Main Typographic Artwork Lockup */}
        <div className="relative inline-block select-none text-[3.7rem] xs:text-[4.3rem] sm:text-[5.2rem] md:text-[6.4rem] lg:text-[8rem] xl:text-[10rem] leading-[0.88] font-clash font-bold text-[#1D42F2] tracking-[-0.03em]">
          
          {/* Top Tilted "Video Editor" Sticker Badge */}
          <div
            className="absolute z-20 pointer-events-none -top-[0.25em] -left-[0.25em] flex flex-col items-start"
            style={{
              transform: "rotate(-10.5deg)",
              transformOrigin: "bottom left",
            }}
          >
            {/* Word "Video" in navy */}
            <span className="font-clash font-bold text-[#1D42F2] text-[0.19em] tracking-[1px] leading-none mb-[0.08em] ml-[0.35em]">
              Video
            </span>
            
            {/* Orange "Editor" Tape Badge with slanted cut edges */}
            <div
              className="bg-[#C7E72B] text-white px-[0.20em] py-[0.05em] shadow-[0_4px_14px_rgba(245,121,27,0.35),0_2px_6px_rgba(0,0,0,0.12)] flex items-center justify-center"
              style={{
                clipPath: "polygon(5% 0%, 100% 0%, 95% 100%, 0% 100%)",
              }}
            >
              <span className="font-clash font-bold text-black text-[0.21em] tracking-[1px] leading-none">
                Editor
              </span>
            </div>
          </div>

          {/* Line 1: PORT + Side Stack (Dash & 2026) */}
          <div className="flex tracking-[0.03em] items-baseline">
            <span>PORT</span>
            {/* Dash and 2026 placed to the right of T */}
            <div className="inline-flex flex-col items-center justify-end ml-[0.38em] self-end mb-[0.05em]">
              {/* Navy Dash */}
              <div className="w-[0.78em] h-[0.22em] bg-[#1D42F2]" />
              {/* Orange 2026 */}
              <span className="font-clash font-bold text-black text-[0.24em] leading-none mt-[0.14em] tracking-normal">
                2026
              </span>
            </div>
          </div>

          {/* Line 2: FOLIO. (Indented so 'F' starts exactly under 'R' of PORT) */}
          <div className="flex items-baseline mt-[0.06em] ml-[2rem]">
            {/* Invisible 'PO' spacer so indentation is 100% mathematically locked to 'PO' */}
            <span className="opacity-0 pointer-events-none select-none aria-hidden" tabIndex={-1}>
              PO
            </span>
            <span className=" text-[#C7E72B] tracking-[0.03em]">FOLIO.</span>
          </div>

          {/* Line 3: The 3 Colored Bars beneath FOLIO. */}
          <div className="flex items-center gap-[0.16em]">
            {/* Invisible spacer matching 'PO' so bars start directly under 'F' of FOLIO */}
            <span className="opacity-0 pointer-events-none select-none aria-hidden" tabIndex={-1}>
              PO
            </span>
            <div className="w-[0.80em] h-[0.22em] bg-[#1D42F2] rounded-[2px]" />
            <div className="w-[0.80em] h-[0.22em] bg-[#C7E72B] rounded-[2px]" />
            <div className="w-[0.80em] h-[0.22em] bg-black rounded-[2px] shadow-[0_1px_3px_rgba(0,0,0,0.06)]" />
          </div>
        </div>

        {/* Subtitle / Bio Statement */}
        <p className="mt-5 w-[90%] text-center font-clash font-medium text-black text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed tracking-wide text-balance">
          I help brands and creators stand out through cinematic videography, sharp photography, high-retention edits, and strategy-driven content—from raw concept to final export.
        </p>
      </div>
    </section>
  );
}
