"use client";

import { useState } from "react";

// Components
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LightboxModal from "@/components/LightboxModal";
import ScrollProgressBar from "@/components/ScrollProgressBar";

// Sections
import Hero from "@/sections/Hero";
import DataMarquee from "@/sections/DataMarquee";
import AboutSection from "@/sections/AboutSection";
import StatsSection from "@/sections/StatsSection";
import ProjectsSection from "@/sections/ProjectsSection";
import VideoShowcase from "@/sections/VideoShowcase";
import BeforeAfterColorGrade from "@/sections/BeforeAfterColorGrade";
import ContentCreatorReels from "@/sections/ContentCreatorReels";
import ServicesSection from "@/sections/ServicesSection";
import GearSection from "@/sections/GearSection";
import CreativeProcessSection from "@/sections/CreativeProcessSection";
import Testimonials from "@/sections/Testimonials";
import ContactSection from "@/sections/ContactSection";

import { PhotoItem } from "@/data/portfolio";

export default function Home() {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);
  const [videoModalData, setVideoModalData] = useState<{ url: string; title: string } | null>(null);
  const [isFolderPopupOpen, setIsFolderPopupOpen] = useState(false);

  const handleOpenVideo = (url: string, title: string) => {
    setVideoModalData({ url, title });
  };

  const handleCloseModal = () => {
    setSelectedPhoto(null);
    setVideoModalData(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fff] text-zinc-900 relative">
      {/* Pinned Fixed Grid Background */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[#fff] bg-grid-pattern" />

      <ScrollProgressBar />

      <Navbar hidden={isFolderPopupOpen || Boolean(selectedPhoto) || Boolean(videoModalData)} />

      <main className="flex-1 relative z-10">
        {/* Full-Screen Hero Banner */}
        <Hero />

        {/* Dynamic Data Marquee Ticker */}
        <DataMarquee />

        {/* Creator Intro & Highlights */}
        <AboutSection onOpenVideo={handleOpenVideo} />

        {/* High-Impact Creative & Production Stats */}
        <StatsSection />

        {/* Projects Showcase */}
        <ProjectsSection
          onSelectPhoto={(photo) => setSelectedPhoto(photo)}
          onPopupChange={setIsFolderPopupOpen}
        />

        {/* Cinematography & Commercial Films */}
        {/* <VideoShowcase onOpenVideo={handleOpenVideo} /> */}

        {/* Interactive Before & After Color Grading Slider */}
        {/* <BeforeAfterColorGrade /> */}

        {/* Short-Form Creator & Viral Reels */}
        {/* <ContentCreatorReels /> */}

        {/* Freelance Services & Workflow */}
        <ServicesSection />

        {/* Production Hardware & Post Suite */}
        {/* <GearSection /> */}

        {/* Creative Process (How We Work) */}
        <CreativeProcessSection />

        {/* Testimonials & Brand Endorsements */}
        <Testimonials />

        {/* Interactive Booking & Inquiry Form */}
        <ContactSection />
      </main>

      <Footer />

      {/* Global Lightbox / Video Modal */}
      <LightboxModal
        selectedPhoto={selectedPhoto}
        videoData={videoModalData}
        onClose={handleCloseModal}
      />
    </div>
  );
}
