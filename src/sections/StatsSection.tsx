"use client";

import { motion } from "framer-motion";
import { Film, TrendingUp, Clock, Award } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function StatsSection() {
  // 4 Core Achievement Stats for the 2x2 Left Grid
  const stats = [
    {
      id: "editing",
      value: "5+",
      label: "Yrs Video Editing",
      icon: Film,
    },
    {
      id: "creation",
      value: "8+",
      label: "Yrs Content Creation",
      icon: Clock,
    },
    {
      id: "projects",
      value: PORTFOLIO_DATA.creator.completedProjects,
      label: "Projects Done",
      icon: Award,
    },
    {
      id: "reach",
      value: PORTFOLIO_DATA.creator.totalReach,
      label: "Digital Reach",
      icon: TrendingUp,
    },
  ];

  const experiencePoints = [
    "Experience working as a Social Media Manager.",
    "Strong understanding of social media trends and content formats.",
    "Experience creating, editing and managing my own Instagram content.",
    "Understanding of audience engagement and platform-specific content.",
    "Versatile editing skills across different styles and niches.",
  ];

  const coreSkills = [
    "Mobile Videography & Shooting",
    "Video Editing",
    "Creative Angles & Camera Framing",
    "Video Transitions & Effects",
    "Music Synchronisation & Timing",
    "Trend-based Content Creation",
    "Reference-matching accuracy",
    "Attention to Detail & Timely Delivery",
    "Long form & short form content creation",
  ];

  return (
    <section
      id="skills"
      className="relative z-20 w-full bg-transparent py-8 sm:py-10 md:py-12 overflow-hidden select-none"
    >
      <div className="w-[90%] max-w-5xl mx-auto">
        
        {/* Section Heading: Centered Bold Clash Display */}
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="font-clash font-bold text-black text-2xl sm:text-3xl md:text-4xl tracking-wider uppercase">
            SKILLS & EXPERIENCE
          </h2>
        </div>

        {/* Two-Column Layout: Left 2x2 3D Cards, Right Skill Progress Bars */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 xl:gap-20">
          
          {/* ——— LEFT COLUMN: 4-PER-ROW ON MOBILE, 2x2 ON DESKTOP ——— */}
          <div className="w-full lg:max-w-md flex-shrink-0">
            <div className="grid grid-cols-4 lg:grid-cols-2 gap-2 sm:gap-3 lg:gap-6">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.id}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="group relative w-full h-24 sm:h-28 lg:w-[180px] lg:h-[150px] rounded-xl sm:rounded-2xl lg:rounded-3xl border-[2px] hover:border-[2px] hover:border-[#C7E72B] bg-white border-black/20 shadow-[0_6px_0_0_#C7E72B] lg:shadow-[0_8px_0_0_#C7E72B] hover:shadow-[0_12px_0_0_#C7E72B] hover:-translate-y-1 transition-all duration-300 p-2 sm:p-3 lg:p-5 flex flex-col items-center justify-center text-center cursor-default"
                  >
                    {/* Stat Number */}
                    <span className="font-clash font-bold text-[#1D42F2] text-base sm:text-xl lg:text-[32px] leading-tight tracking-tight">
                      {stat.value}
                    </span>

                    {/* Label */}
                    <span className="font-clash font-medium text-black text-[10px] sm:text-xs lg:text-sm leading-tight mt-1">
                      {stat.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* ——— RIGHT COLUMN: SINGLE EXPERIENCE & SKILL CARD ——— */}
          <div className="w-full flex-1 max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="bg-white rounded-3xl border-2 border-[#1D42F2]/15 shadow-[0_12px_32px_rgba(29,66,242,0.07)] p-6 sm:p-8"
            >
              <ul className="space-y-4">
                {experiencePoints.map((point) => (
                  <li key={point} className="flex items-start gap-3.5">
                    <span className="mt-2 w-2.5 h-2.5 rounded-full bg-[#C7E72B] ring-2 ring-[#1D42F2] flex-shrink-0" />
                    <span className="font-clash font-medium text-[#111215] text-sm sm:text-base leading-relaxed">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

        </div>

        {/* ——— CORE SKILLS GRID ——— */}
        <div className="mt-12 sm:mt-14">
          <h3 className="font-clash font-bold text-black text-lg sm:text-xl tracking-wide uppercase text-center mb-6">
            Core Skills
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {coreSkills.map((skill, idx) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="flex items-center gap-3 bg-white rounded-2xl border border-[#1D42F2]/15 hover:border-[#1D42F2] px-4 py-3.5 shadow-[0_6px_18px_rgba(29,66,242,0.05)] transition-colors"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#C7E72B] ring-2 ring-[#1D42F2] flex-shrink-0" />
                <span className="font-clash font-semibold text-[#111215] text-xs sm:text-sm leading-snug">
                  {skill}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
