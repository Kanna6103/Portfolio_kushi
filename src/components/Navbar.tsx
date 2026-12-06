"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface NavbarProps {
  hidden?: boolean;
}

export default function Navbar({ hidden = false }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const lenis = useLenis();

  useEffect(() => {
    const sectionIds = ["home", "about", "projects", "services", "contact"];

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);

      // Determine which section is currently active in the viewport
      let current = "home";
      const offset = 160;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock page & Lenis scroll while mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      lenis?.start();
    }

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      lenis?.start();
    };
  }, [mobileMenuOpen, lenis]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    setActiveSection(href.replace("#", ""));
    setMobileMenuOpen(false);
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
    if (lenis) {
      lenis.start();
      lenis.scrollTo(href, { duration: 1.1, offset: -96 });
    } else {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Services", href: "#services" },
  ];

  if (hidden) return null;

  return (
    <>
      {/* Full-Screen Backdrop Blur when Mobile Menu is Open */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/25 backdrop-blur-md md:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <header className="fixed top-3 sm:top-5 inset-x-0 mx-auto w-[94%] sm:w-[90%] max-w-4xl z-50 pointer-events-auto font-clash">
      {/* Floating Island Glass Pill */}
      <div
        className={`relative w-full rounded-full transition-all duration-300 px-3.5 sm:px-5 py-2 sm:py-2.5 flex items-center justify-between border ${
          isScrolled
            ? "bg-white/70 backdrop-blur-xl border border-[#1D42F2]/20 shadow-[0_12px_35px_rgba(0,0,0,0.08),0_0_20px_rgba(168,85,247,0.12)]"
            : "bg-white backdrop-blur-xl border border-[#1D42F2]/20 shadow-[0_8px_25px_rgba(0,0,0,0.04)]"
        }`}
      >
        {/* Left: Brand Monogram & Creator Name */}
        <Link
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="group flex items-center gap-2.5 sm:gap-3 flex-shrink-0"
        >
          <div className="relative w-8 h-8 rounded-full p-[1.5px] bg-[#C7E72B] shadow-[0_0_12px_rgba(29,30,33,0.1)] group-hover:shadow-[0_0_18px_[#C7E72B] transition-all">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center font-clash font-bold text-[10px] tracking-wider text-[#1D42F2]">
              RS
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-clash font-semibold tracking-wide text-zinc-900 text-xs sm:text-sm group-hover:text-[#1D42F2] transition-colors whitespace-nowrap">
              {PORTFOLIO_DATA.creator.name}
            </span>
            <span className="font-clash text-[9px] tracking-widest uppercase text-purple-600 -mt-0.5 hidden xs:inline-block">
              Visual Artist
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation Links (Home, About, Projects, Services) */}
        <nav className="hidden md:flex items-center gap-1 px-3 py-1 rounded-full">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`font-clash px-4 py-1.5 text-sm sm:text-base font-medium rounded-full transition-all duration-200 tracking-wide whitespace-nowrap ${
                  isActive
                    ? "bg-[#1D42F2] text-[#F8F0E1] shadow-xs"
                    : "text-[#1D42F2] hover:text-[#F8F0E1] hover:bg-[#1D42F2]"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right: Contact CTA Button & Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Desktop/Tablet Contact CTA Button */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="hidden sm:inline-flex font-clash group relative items-center gap-1.5 px-5 sm:px-6 py-2.5 rounded-full bg-[#C7E72B] text-black hover:bg-black hover:text-[#C7E72B] text-xs sm:text-sm font-bold tracking-wider uppercase transition-all shadow-[0_0_20px-[#1D42F2]] hover:shadow-[0_0_28px-[#1D42F2]] hover:scale-105 active:scale-95"
          >
            <span>Contact</span>
            <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-9 h-9 rounded-full bg-[#1D42F2] hover:bg-[#C7E72B] text-[#C7E72B] hover:text-[#111215] flex items-center justify-center transition-colors shadow-xs cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-4.5 h-4.5 stroke-[2.5]" /> : <Menu className="w-4.5 h-4.5 stroke-[2.5]" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu Card */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden absolute top-full left-0 right-0 mt-3 p-5 rounded-3xl bg-white/95 backdrop-blur-2xl border-2 border-[#1D42F2]/20 shadow-[0_20px_50px_rgba(29,66,242,0.16)] flex flex-col gap-3.5 font-clash"
            >
              {/* Status Strip */}
              <div className="flex items-center justify-between pb-3 border-b border-[#1D42F2]/10 text-xs">
                <span className="flex items-center gap-2 font-semibold text-[#1D42F2]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C7E72B] ring-4 ring-[#C7E72B]/35" />
                  <span>Available for Projects</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#1D42F2]/10 text-[#1D42F2] font-bold text-[11px]">
                  2026
                </span>
              </div>

              {/* Numbered Navigation Rows */}
              <div className="flex flex-col gap-2">
                {navLinks.map((link, idx) => {
                  const isActive = activeSection === link.href.replace("#", "");
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={`group flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-200 ${
                        isActive
                          ? "bg-[#1D42F2] text-white"
                          : "bg-[#F4F6FF] hover:bg-[#1D42F2] text-[#111215] hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-xs font-extrabold transition-colors ${
                            isActive
                              ? "text-[#C7E72B]"
                              : "text-[#1D42F2] group-hover:text-[#C7E72B]"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="text-base font-bold tracking-wide">
                          {link.name}
                        </span>
                      </div>
                      <ArrowUpRight
                        className={`w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all ${
                          isActive
                            ? "text-[#C7E72B]"
                            : "text-[#1D42F2] group-hover:text-[#C7E72B]"
                        }`}
                      />
                    </a>
                  );
                })}
              </div>

              {/* Full-Width Contact CTA */}
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                className="mt-1 flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#C7E72B] hover:bg-[#1D42F2] text-[#111215] hover:text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors shadow-sm"
              >
                <span>Contact / Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
    </>
  );
}
