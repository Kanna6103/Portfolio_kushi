"use client";

import { motion } from "framer-motion";

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discovery & Concept",
    description:
      "We discuss your vision, target audience, mood boards, and deliverables so every shot has a clear purpose.",
  },
  {
    number: "02",
    title: "Production (Shoot Day)",
    description:
      "On-location or studio filming and photography using professional lighting, stabilization, and audio gear.",
  },
  {
    number: "03",
    title: "Post-Production",
    description:
      "Cutting, sound mixing, color grading, and formatting for your exact platforms (16:9, 9:16, or 1:1).",
  },
  {
    number: "04",
    title: "Review & Delivery",
    description:
      "Fast turnaround with dedicated revision rounds, delivered via a high-speed cloud gallery ready to publish.",
  },
];

export default function CreativeProcessSection() {
  return (
    <section
      id="process"
      className="py-14 md:py-20 bg-transparent select-none"
    >
      <div className="w-[90%] mx-auto flex flex-col items-center">
        {/* Header: Parallelogram Badge & Headline */}
        <div className="mb-10 sm:mb-14 flex flex-col items-center text-center">
          <div className="bg-[#1D42F2] px-8 sm:px-10 py-2 sm:py-2.5 shadow-sm inline-flex items-center justify-center -skew-x-[20deg]">
            <h2 className="font-clash font-extrabold text-white text-base sm:text-lg md:text-xl tracking-wider uppercase skew-x-[20deg]">
              CREATIVE PROCESS
            </h2>
          </div>
          <h3 className="font-clash font-bold text-[#1D42F2] text-2xl sm:text-3xl md:text-4xl tracking-tight mt-5">
            From Idea to Final Export
          </h3>
          <p className="font-clash font-normal text-black/75 text-sm sm:text-base mt-3 max-w-xl">
            How We Work — a streamlined four-stage workflow from initial concept to final publish-ready assets.
          </p>
        </div>

        {/* 4-Step Cards Grid: 2 per Row on Mobile, 4 in a Row on Desktop */}
        <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group bg-white rounded-2xl sm:rounded-3xl border-2 border-[#1D42F2]/15 hover:border-[#1D42F2] shadow-[0_10px_28px_rgba(29,66,242,0.06)] hover:shadow-[0_16px_36px_rgba(29,66,242,0.14)] hover:-translate-y-1 transition-all duration-300 p-4 sm:p-7 flex flex-col items-center justify-between text-center"
              >
                <div className="flex flex-col items-center">
                  {/* Top Row: Step Pill */}
                  <div className="mb-3.5 sm:mb-6">
                    <span className="inline-block font-clash font-extrabold text-[10px] sm:text-xs tracking-widest bg-[#1D42F2] text-[#C7E72B] px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full">
                      STEP {step.number}
                    </span>
                  </div>

                  {/* Step Title */}
                  <h4 className="font-clash font-bold text-[#1D42F2] text-sm sm:text-lg md:text-xl mb-2 sm:mb-3 leading-snug">
                    {step.title}
                  </h4>

                  {/* Step Description */}
                  <p className="font-clash font-normal text-black/80 text-xs sm:text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Bottom Accent Bar */}
                <div className="w-full mt-4 sm:mt-6 pt-1 sm:pt-2 flex justify-center">
                  <div className="h-1 sm:h-1.5 w-10 sm:w-12 group-hover:w-full rounded-full bg-[#C7E72B] transition-all duration-500" />
                </div>
              </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
