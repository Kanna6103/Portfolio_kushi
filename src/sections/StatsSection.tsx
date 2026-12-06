"use client";

import { motion } from "framer-motion";
import { Film, TrendingUp, Clock, Award } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function StatsSection() {
  // 4 Core Achievement Stats for the 2x2 Left Grid
  const stats = [
    {
      id: "projects",
      value: PORTFOLIO_DATA.creator.completedProjects,
      label: "Projects Done",
      icon: Film,
    },
    {
      id: "reach",
      value: PORTFOLIO_DATA.creator.totalReach,
      label: "Digital Reach",
      icon: TrendingUp,
    },
    {
      id: "experience",
      value: PORTFOLIO_DATA.creator.experienceYears,
      label: "Experience",
      icon: Clock,
    },
    {
      id: "satisfaction",
      value: "99%",
      label: "Client Rating",
      icon: Award,
    },
  ];

  // 4 Core Skills matching the reference image
  const skills = [
    {
      title: "Video Editing",
      percentage: 92,
    },
    {
      title: "Cinematography",
      percentage: 72,
    },
    {
      title: "Photography",
      percentage: 95,
    },
    {
      title: "Sound Mixing",
      percentage: 80,
    },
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

          {/* ——— RIGHT COLUMN: 4 SKILL PROGRESS BARS ——— */}
          <div className="w-full flex-1 max-w-xl space-y-6 sm:space-y-8">
            {skills.map((skill, index) => (
              <div key={skill.title} className="group">
                {/* Skill Title & Optional Percentage */}
                <div className="flex items-center justify-between mb-2">
                  <span className="font-clash font-bold text-[#1D42F2] text-sm sm:text-base md:text-lg tracking-wide">
                    {skill.title}
                  </span>
                  <span className="font-clash font-semibold text-[#1D42F2] text-xs sm:text-sm">
                    {skill.percentage}%
                  </span>
                </div>

                {/* Progress Bar Track with Smooth Orange Fill */}
                <div className="relative w-full h-4 sm:h-5 bg-[#F4FFBF] rounded-full overflow-hidden p-0.5 shadow-inner">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.2,
                      ease: [0.16, 1, 0.3, 1],
                      delay: index * 0.1,
                    }}
                    className="h-full bg-[#C7E72B] rounded-full shadow-[0_2px_8px_rgba(255,163,0,0.35)]"
                  />
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
