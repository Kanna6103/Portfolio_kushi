"use client";

export default function DataMarquee() {
  const tools = [
    "PREMIERE PRO",
    "AFTER EFFECTS",
    "DAVINCI RESOLVE",
    "CANVA",
    "VN EDITOR",
    "CAP CUT",
    "ILLUSTRATOR",
  ];

  // Repeat items for seamless continuous infinite marquee loop
  const marqueeItems = [
    ...tools,
    ...tools,
    ...tools,
    ...tools,
  ];

  return (
    <section className="relative w-full bg-transparent pt-20 sm:pt-28 md:pt-32 -mt-12 sm:-mt-20 md:-mt-22 pb-28 sm:pb-24 md:pb-18 overflow-hidden select-none pointer-events-none z-20">
      {/* Tilted Marquee Ribbon - plenty of top padding ensures the left edge is never cropped */}
      <div
        className="relative w-[130%] -left-[15%] bg-[#1D42F2] py-3 sm:py-3.5 md:py-4 flex items-center overflow-hidden"
        style={{
          transform: "rotate(4.5deg)",
          transformOrigin: "center center",
        }}
      >
        {/* Continuous smooth marquee track */}
        <div className="animate-marquee flex items-center">
          {marqueeItems.map((name, idx) => (
            <div
              key={`marquee-item-${idx}`}
              className="flex items-center gap-5 sm:gap-7 md:gap-9 mx-3 sm:mx-4 md:mx-5 flex-shrink-0 cursor-default"
            >
              {/* White Star Sparkle Icon */}
              <span className="text-xs text-[#C7E72B] sm:text-sm md:text-base select-none font-bold">
                ✦
              </span>

              {/* Tool Name in Bold White Clash Display */}
              <span className="text-white font-clash font-bold text-xs sm:text-sm md:text-base tracking-widest uppercase whitespace-nowrap">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
