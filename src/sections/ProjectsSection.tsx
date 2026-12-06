"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PORTFOLIO_DATA, PhotoItem } from "@/data/portfolio";

interface ProjectsSectionProps {
  onSelectPhoto: (photo: PhotoItem) => void;
  onPopupChange?: (isOpen: boolean) => void;
}

interface ProjectFolder {
  number: string;
  titleLine1: string;
  titleLine2: string;
  fullTitle: string;
  filesLabel: string;
  coverPhoto: PhotoItem;
  files: PhotoItem[];
}

export default function ProjectsSection({ onSelectPhoto, onPopupChange }: ProjectsSectionProps) {
  const photos = PORTFOLIO_DATA.photos;
  const [activeFolder, setActiveFolder] = useState<ProjectFolder | null>(null);

  // Notify parent when popup opens/closes and handle Escape key
  useEffect(() => {
    onPopupChange?.(Boolean(activeFolder));

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveFolder(null);
      }
    };
    if (activeFolder) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeFolder, onPopupChange]);

  const projectFolders: ProjectFolder[] = [
    {
      number: "01",
      titleLine1: "Event",
      titleLine2: "Highlights",
      fullTitle: "Event Highlights",
      filesLabel: "5 Files",
      coverPhoto: photos[0],
      files: [
        { ...photos[0], id: "eh-1", title: "Holi Event" },
        { ...photos[2], id: "eh-2", title: "Onam Event" },
        { ...photos[3], id: "eh-3", title: "Annual Fest" },
        { ...photos[5], id: "eh-4", title: "Stage Night" },
        { ...photos[6], id: "eh-5", title: "Aftermovie Cut" },
      ],
    },
    {
      number: "02",
      titleLine1: "Editorial",
      titleLine2: "Portraits",
      fullTitle: "Editorial Portraits",
      filesLabel: "4 Files",
      coverPhoto: photos[1],
      files: [
        { ...photos[1], id: "ep-1", title: "Violet Shadows" },
        { ...photos[4], id: "ep-2", title: "Silent Maestro" },
        { ...photos[5], id: "ep-3", title: "Desert Lookbook" },
        { ...photos[7], id: "ep-4", title: "Monochrome Gaze" },
      ],
    },
    {
      number: "03",
      titleLine1: "Commercial",
      titleLine2: "Campaigns",
      fullTitle: "Commercial Campaigns",
      filesLabel: "6 Files",
      coverPhoto: photos[3],
      files: [
        { ...photos[3], id: "cc-1", title: "Chrono Launch" },
        { ...photos[6], id: "cc-2", title: "Architettura" },
        { ...photos[0], id: "cc-3", title: "Night Drive" },
        { ...photos[1], id: "cc-4", title: "Maison Film" },
        { ...photos[2], id: "cc-5", title: "Autumn Drop" },
        { ...photos[4], id: "cc-6", title: "Studio Spot" },
      ],
    },
    {
      number: "04",
      titleLine1: "Street &",
      titleLine2: "Travel",
      fullTitle: "Street & Travel",
      filesLabel: "5 Files",
      coverPhoto: photos[2],
      files: [
        { ...photos[2], id: "st-1", title: "Kyoto Morning" },
        { ...photos[0], id: "st-2", title: "Tokyo Neon" },
        { ...photos[5], id: "st-3", title: "Dune Horizon" },
        { ...photos[6], id: "st-4", title: "Metro Lines" },
        { ...photos[7], id: "st-5", title: "City Candid" },
      ],
    },
    {
      number: "05",
      titleLine1: "Studio",
      titleLine2: "Series",
      fullTitle: "Studio Series",
      filesLabel: "4 Files",
      coverPhoto: photos[5],
      files: [
        { ...photos[5], id: "ss-1", title: "Strobe Set 01" },
        { ...photos[1], id: "ss-2", title: "Key Light" },
        { ...photos[4], id: "ss-3", title: "Close Portrait" },
        { ...photos[7], id: "ss-4", title: "Silver Contrast" },
      ],
    },
    {
      number: "06",
      titleLine1: "Brand",
      titleLine2: "Films",
      fullTitle: "Brand Films",
      filesLabel: "7 Files",
      coverPhoto: photos[6],
      files: [
        { ...photos[6], id: "bf-1", title: "Atelier Cut" },
        { ...photos[3], id: "bf-2", title: "Vanguard Teaser" },
        { ...photos[0], id: "bf-3", title: "Urban Motion" },
        { ...photos[1], id: "bf-4", title: "Runway BTS" },
        { ...photos[2], id: "bf-5", title: "Origin Story" },
        { ...photos[4], id: "bf-6", title: "Soundscape" },
        { ...photos[5], id: "bf-7", title: "Director's Cut" },
      ],
    },
    {
      number: "07",
      titleLine1: "Monochrome",
      titleLine2: "Gaze",
      fullTitle: "Monochrome Gaze",
      filesLabel: "5 Files",
      coverPhoto: photos[7],
      files: [
        { ...photos[7], id: "mg-1", title: "Frame 01" },
        { ...photos[4], id: "mg-2", title: "Frame 02" },
        { ...photos[1], id: "mg-3", title: "Frame 03" },
        { ...photos[2], id: "mg-4", title: "Frame 04" },
        { ...photos[5], id: "mg-5", title: "Frame 05" },
      ],
    },
    {
      number: "08",
      titleLine1: "Maestro",
      titleLine2: "Session",
      fullTitle: "Maestro Session",
      filesLabel: "6 Files",
      coverPhoto: photos[4],
      files: [
        { ...photos[4], id: "ms-1", title: "Rehearsal" },
        { ...photos[6], id: "ms-2", title: "Backstage" },
        { ...photos[3], id: "ms-3", title: "Detail Shot" },
        { ...photos[0], id: "ms-4", title: "Encore" },
        { ...photos[1], id: "ms-5", title: "Soundcheck" },
        { ...photos[7], id: "ms-6", title: "Final Bow" },
      ],
    },
  ];

  return (
    <section id="projects" className="py-12 md:py-16 bg-transparent select-none">
      <div className="w-[90%] mx-auto flex flex-col items-center">
        {/* Centered Dark Navy Parallelogram Banner & Description */}
        <div className="mb-10 sm:mb-14 flex flex-col items-center text-center">
          <div className="bg-[#1D42F2] px-8 sm:px-10 py-2 sm:py-2.5 shadow-sm inline-flex items-center justify-center -skew-x-[20deg]">
            <h2 className="font-clash font-extrabold text-white text-base sm:text-lg md:text-xl tracking-wider uppercase skew-x-[20deg]">
              PROJECTS
            </h2>
          </div>
          <h3 className="font-clash font-bold text-[#1D42F2] text-2xl sm:text-3xl md:text-4xl tracking-tight mt-5">
            Selected Frames &amp; Campaigns
          </h3>
          <p className="font-clash font-normal text-black text-md sm:text-md md:text-lg max-w-3xl leading-relaxed mt-3">
            Explore curated collections of commercial campaigns, event highlights, editorial portraits, and visual stories crafted for brands and creators.
          </p>
        </div>

        {/* 8 Folder Cards: 2 per Row on Mobile, 4 in a Row on Desktop */}
        <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 xl:gap-8">
          {projectFolders.map((project) => (
            <div
              key={project.number}
              onClick={() => setActiveFolder(project)}
              className="group relative w-full aspect-square sm:aspect-4/3 rounded-[18px] sm:rounded-[24px] overflow-hidden border-[4px] sm:border-[7px] border-black bg-black shadow-[0_12px_30px_rgba(30,34,61,0.12)] hover:shadow-[0_18px_40px_rgba(30,34,61,0.22)] hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
            >
              {/* Top Preview Image Peeking Behind Folder Tab */}
              <div className="absolute inset-x-0 top-0 h-[55%] overflow-hidden bg-zinc-800">
                <Image
                  src={project.coverPhoto.image}
                  alt={project.fullTitle}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>

              {/* Bottom Dark Folder Shape Overlay */}
              <div className="absolute inset-x-0 bottom-0 h-[66%]">
                {/* SVG Folder Tab Cutout */}
                <svg
                  viewBox="0 0 300 190"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full block pointer-events-none"
                >
                  <path
                    d="M 0,18 Q 0,0 18,0 L 74,0 Q 90,0 100,12 L 116,30 Q 124,40 140,40 L 282,40 Q 300,40 300,58 L 300,190 L 0,190 Z"
                    fill="#141414ff"
                  />
                </svg>

                {/* Folder Text Content */}
                <div className="relative z-10 h-full w-full px-3.5 sm:px-5 xl:px-6 pt-2 sm:pt-3 pb-3 sm:pb-5 flex flex-col justify-between">
                  <div>
                    {/* Folder Number Inside Left Tab */}
                    <span className="block font-clash font-bold text-white text-lg sm:text-2xl xl:text-[26px] leading-none tracking-[2px] sm:tracking-[4px]">
                      {project.number}
                    </span>

                    {/* Project Title */}
                    <h3 className="font-clash font-semibold text-white text-xs sm:text-lg xl:text-xl leading-snug tracking-[1px] sm:tracking-[2px] mt-2.5 sm:mt-4 group-hover:text-[#C7E72B] transition-colors">
                      <span className="block">{project.titleLine1}</span>
                      <span className="block">{project.titleLine2}</span>
                    </h3>
                  </div>

                  {/* Bottom Right File Count */}
                  <div className="self-end">
                    <span className="font-clash font-semibold text-white/95 text-[10px] sm:text-xs md:text-sm tracking-[1px] sm:tracking-[2px]">
                      {project.filesLabel}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Folder Window Popup Modal */}
      <AnimatePresence>
        {activeFolder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveFolder(null)}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl h-[90vh] max-h-[660px] rounded-2xl sm:rounded-3xl bg-white border border-[#1D42F2]/20 shadow-[0_25px_70px_rgba(0,0,0,0.45)] overflow-hidden flex flex-col"
            >
              {/* Top Window Title Bar */}
              <div className="px-5 sm:px-6 py-3.5 border-b border-[#1D42F2]/35 flex items-center justify-between flex-shrink-0">
                {/* Left: 3 Brand Dots (Navy, Orange, White) */}
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-[#1D42F2]" />
                  <span className="w-4 h-4 rounded-full bg-[#C7E72B]" />
                  <span className="w-4 h-4 rounded-full bg-black shadow-xs" />
                </div>

                {/* Right: Dummy List Lines & Close Button */}
                <div className="flex items-center gap-3">
                  <Menu className="w-5 h-5 text-[#1D42F2] stroke-[2.5]" aria-hidden="true" />

                  <button
                    type="button"
                    onClick={() => setActiveFolder(null)}
                    aria-label="Close folder popup"
                    className="w-7 h-7 rounded-full bg-black hover:bg-[#1D42F2] text-white hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="flex-1 p-6 sm:p-8 md:p-10 overflow-y-auto flex flex-col">
                {/* Centered Folder Title */}
                <h3 className="font-clash font-bold text-[#1D42F2] text-xl sm:text-2xl md:text-[26px] text-center tracking-wide mb-7 sm:mb-9 flex-shrink-0">
                  {activeFolder.fullTitle}
                </h3>

                {/* Files Grid or Empty State */}
                {activeFolder.files.length === 0 ? (
                  <div className="flex-1 flex items-center justify-center">
                    <p className="font-clash font-medium text-[#1D42F2]/60 text-sm sm:text-base">
                      No files available in this folder.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 sm:gap-6">
                    {activeFolder.files.map((file) => (
                      <div
                        key={file.id}
                        onClick={() => onSelectPhoto(file)}
                        className="group flex flex-col items-center hover:bg-[#dbdbdb] rounded-[12px] py-[5px] px-[8px] cursor-pointer"
                      >
                        <div className="relative w-full aspect-[4/3] mt-[5px] rounded-xl sm:rounded-xl bg-[#EDE0C7] overflow-hidden shadow-sm group-hover:shadow-md border border-[#1D42F2]/10 transition-all duration-300 group-hover:-translate-y-1">
                          <Image
                            src={file.image}
                            alt={file.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 640px) 45vw, 200px"
                          />
                        </div>
                        <span className="font-clash font-semibold text-black text-xs sm:text-sm text-center mt-2.5 group-hover:text-[#1D42F2] transition-colors">
                          {file.title}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
