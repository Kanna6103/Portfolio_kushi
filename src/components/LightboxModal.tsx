"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, Camera, Film, ExternalLink } from "lucide-react";
import { PhotoItem } from "@/data/portfolio";

interface LightboxModalProps {
  selectedPhoto: PhotoItem | null;
  videoData: { url: string; title: string } | null;
  onClose: () => void;
}

export default function LightboxModal({
  selectedPhoto,
  videoData,
  onClose,
}: LightboxModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (selectedPhoto || videoData) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPhoto, videoData, onClose]);

  if (!selectedPhoto && !videoData) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 sm:p-6"
      onClick={onClose}
    >
      {/* Photo Lightbox */}
      {selectedPhoto && (
        <div
          className="relative max-w-5xl w-full bg-white rounded-3xl overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.4)] border border-zinc-200 flex flex-col max-h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between p-4 border-b border-zinc-200 text-zinc-900 bg-white">
            <div className="flex items-center gap-2">
              <Camera className="w-4 h-4 text-purple-600" />
              <span className="font-semibold text-sm">{selectedPhoto.title}</span>
              <span className="text-xs text-purple-600 hidden sm:inline font-mono">
                ({selectedPhoto.category})
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 transition-colors border border-zinc-200"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Image Display */}
          <div
            className="relative flex-1 min-h-[50vh] sm:min-h-[65vh] w-full bg-zinc-950 flex items-center justify-center overflow-hidden"
            style={{ position: "relative" }}
          >
            <Image
              src={selectedPhoto.image}
              alt={selectedPhoto.title}
              fill
              className="object-contain"
              sizes="90vw"
              priority
            />
          </div>

          {/* Bottom EXIF & Metadata Bar */}
          <div className="p-4 bg-white border-t border-zinc-200 text-zinc-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div>
              <p className="font-medium text-zinc-700">
                Client: {selectedPhoto.client} • Year: {selectedPhoto.year}
              </p>
              <p className="text-[11px] font-mono text-purple-600 mt-0.5">
                EXIF: {selectedPhoto.exif}
              </p>
            </div>
            <a
              href={selectedPhoto.image}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-700 text-[11px] font-mono transition-colors border border-purple-200"
            >
              <span>View Full Resolution</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}

      {/* Video Player Modal */}
      {videoData && (
        <div
          className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.4)] border border-zinc-200 flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-zinc-200 text-zinc-900 bg-white">
            <div className="flex items-center gap-2">
              <Film className="w-4 h-4 text-purple-600" />
              <span className="font-semibold text-sm">{videoData.title}</span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 transition-colors border border-zinc-200"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Video Iframe Container */}
          <div className="relative aspect-video w-full bg-black">
            <iframe
              src={`${videoData.url}?autoplay=1&rel=0`}
              title={videoData.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>

          {/* Footer note */}
          <div className="p-3 bg-zinc-50 border-t border-zinc-200 text-[11px] font-mono text-purple-700 flex items-center justify-between">
            <span>DIRECTOR & COLORIST CUT</span>
            <span className="text-zinc-500">PRESS ESC TO CLOSE</span>
          </div>
        </div>
      )}
    </div>
  );
}
