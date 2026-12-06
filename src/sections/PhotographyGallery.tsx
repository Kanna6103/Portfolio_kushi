"use client";

import Image from "next/image";
import { PORTFOLIO_DATA, PhotoItem } from "@/data/portfolio";

interface PhotographyGalleryProps {
  onSelectPhoto: (photo: PhotoItem) => void;
}

interface ProjectFolder {
  number: string;
  titleLine1: string;
  titleLine2: string;
  filesLabel: string;
  photo: PhotoItem;
}

export default function PhotographyGallery({ onSelectPhoto }: PhotographyGalleryProps) {
  const photos = PORTFOLIO_DATA.photos;

  const projectFolders: ProjectFolder[] = [
    {
      number: "01",
      titleLine1: "Event",
      titleLine2: "Highlights",
      filesLabel: "5 Files",
      photo: photos[0],
    },
    {
      number: "02",
      titleLine1: "Editorial",
      titleLine2: "Portraits",
      filesLabel: "4 Files",
      photo: photos[1],
    },
    {
      number: "03",
      titleLine1: "Commercial",
      titleLine2: "Campaigns",
      filesLabel: "6 Files",
      photo: photos[3],
    },
    {
      number: "04",
      titleLine1: "Street &",
      titleLine2: "Travel",
      filesLabel: "5 Files",
      photo: photos[2],
    },
    {
      number: "05",
      titleLine1: "Studio",
      titleLine2: "Series",
      filesLabel: "4 Files",
      photo: photos[5],
    },
  ];

  return (
    <section id="projects" className="py-12 md:py-16 bg-transparent select-none">
      <div className="w-[90%] mx-auto flex flex-col items-center">
        {/* Centered Dark Navy Parallelogram Banner */}
        <div className="mb-12 sm:mb-16">
          <div className="bg-[#1D42F2] px-8 sm:px-10 py-2 sm:py-2.5 shadow-sm inline-flex items-center justify-center -skew-x-[20deg]">
            <h2 className="font-clash font-extrabold text-[#C7E72B] text-base sm:text-lg md:text-xl tracking-wider uppercase skew-x-[20deg]">
              PROJECTS
            </h2>
          </div>
        </div>

        {/* 5 Folder Cards in a Single Row on Desktop */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 xl:gap-6">
          {projectFolders.map((project) => (
            <div
              key={project.number}
              onClick={() => onSelectPhoto(project.photo)}
              className="group relative w-full aspect-square rounded-[22px] overflow-hidden border-[5px] border-[#111215] bg-[#111215] shadow-[0_12px_30px_rgba(30,34,61,0.12)] hover:shadow-[0_18px_40px_rgba(30,34,61,0.22)] hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
            >
              {/* Top Preview Image Peeking Behind Folder Tab */}
              <div className="absolute inset-x-0 top-0 h-[55%] overflow-hidden bg-zinc-800">
                <Image
                  src={project.photo.image}
                  alt={`${project.titleLine1} ${project.titleLine2}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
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
                    fill="#111215"
                  />
                </svg>

                {/* Folder Text Content */}
                <div className="relative z-10 h-full w-full px-4 xl:px-5 pt-2.5 pb-4 flex flex-col justify-between">
                  <div>
                    {/* Folder Number Inside Left Tab */}
                    <span className="block font-clash font-bold text-white text-xl xl:text-2xl leading-none tracking-[4px]">
                      {project.number}
                    </span>

                    {/* Project Title */}
                    <h3 className="font-clash font-bold text-white text-base xl:text-lg leading-snug tracking-[2px] mt-3 xl:mt-4 group-hover:text-[#C7E72B] transition-colors">
                      <span className="block">{project.titleLine1}</span>
                      <span className="block">{project.titleLine2}</span>
                    </h3>
                  </div>

                  {/* Bottom Right File Count */}
                  <div className="self-end">
                    <span className="font-clash font-semibold text-white/95 text-xs tracking-wide">
                      {project.filesLabel}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
