"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";

export default function ContactSection() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const services = [
    "Photography",
    "Videography",
    "Video Editing",
    "Freelancing",
  ];

  const socials = [
    {
      name: "Facebook",
      href: "https://facebook.com",
      svg: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      ),
    },
    {
      name: "Twitter",
      href: "https://x.com",
      svg: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
          <path d="M22.162 5.656a8.384 8.384 0 0 1-2.402.658A4.196 4.196 0 0 0 21.6 4c-.82.488-1.719.83-2.656 1.015a4.182 4.182 0 0 0-7.126 3.814 11.874 11.874 0 0 1-8.62-4.37 4.168 4.168 0 0 0-.566 2.103c0 1.45.738 2.731 1.86 3.481a4.168 4.168 0 0 1-1.894-.523v.052a4.185 4.185 0 0 0 3.355 4.101 4.21 4.21 0 0 1-1.89.072A4.185 4.185 0 0 0 7.97 16.65a8.394 8.394 0 0 1-6.191 1.732 11.83 11.83 0 0 0 6.41 1.88c7.693 0 11.9-6.373 11.9-11.9 0-.18-.005-.362-.013-.54a8.496 8.496 0 0 0 2.087-2.165z" />
        </svg>
      ),
    },
    {
      name: "Pinterest",
      href: "https://pinterest.com",
      svg: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
          <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.176-4.068-2.845 0-4.516 2.135-4.516 4.34 0 .859.331 1.781.745 2.281a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.525-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://instagram.com",
      svg: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: "https://youtube.com",
      svg: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="contact" className="py-14 md:py-20 bg-transparent select-none">
      <div className="w-[90%] max-w-5xl mx-auto flex flex-col items-center">
        {/* Centered Header */}
        <div className="mb-10 sm:mb-12 flex flex-col items-center text-center">
          <div className="bg-[#1D42F2] px-8 sm:px-10 py-2 sm:py-2.5 shadow-sm inline-flex items-center justify-center -skew-x-[20deg]">
            <h2 className="font-clash font-extrabold text-white text-base sm:text-lg md:text-xl tracking-wider uppercase skew-x-[20deg]">
              CONTACT
            </h2>
          </div>
          <h3 className="font-clash font-bold text-[#1D42F2] text-2xl sm:text-3xl md:text-4xl tracking-tight mt-5">
            Let&rsquo;s Work Together
          </h3>
          <p className="font-clash font-normal text-black/80 text-sm sm:text-base max-w-2xl leading-relaxed mt-3">
            Have an upcoming shoot, commercial campaign, or editing project in mind? Fill out the form below and I&rsquo;ll get back to you within 24 hours.
          </p>
        </div>

        {/* White Background Card Container */}
        <div className="w-full bg-white rounded-3xl border-2 border-[#1D42F2]/15 shadow-[0_14px_40px_rgba(29,66,242,0.08)] p-6 sm:p-8 lg:p-10">
          {/* Two-Column Layout: Left Form | Right Lime Info Card */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* ——— LEFT: FORM ——— */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              {formSubmitted ? (
                <div className="h-full min-h-[340px] bg-white rounded-3xl border border-[#1D42F2]/15 p-8 sm:p-10 text-center flex flex-col items-center justify-center font-clash shadow-sm">
                  <div className="w-14 h-14 rounded-full bg-[#C7E72B] text-[#111215] flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1D42F2]">
                    Message Sent!
                  </h3>
                  <p className="text-zinc-600 text-sm mt-2 max-w-md">
                    Thanks,{" "}
                    <span className="font-bold text-[#111215]">
                      {formData.fullName || "there"}
                    </span>
                    . I&rsquo;ll get back to you within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({
                        fullName: "",
                        email: "",
                        phone: "",
                        service: "",
                        message: "",
                      });
                    }}
                    className="mt-6 px-7 py-2.5 rounded-full bg-[#C7E72B] hover:bg-[#1D42F2] text-[#111215] hover:text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-clash">
                  {/* Row 1: Full Name */}
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    placeholder="Full Name *"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#F3F4F6] border border-transparent text-[#111215] text-sm focus:outline-none focus:bg-white focus:border-[#1D42F2] transition-all placeholder:text-zinc-500"
                  />

                  {/* Row 2: Mail ID & Phone Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="Mail ID *"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#F3F4F6] border border-transparent text-[#111215] text-sm focus:outline-none focus:bg-white focus:border-[#1D42F2] transition-all placeholder:text-zinc-500"
                    />
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="Phone Number *"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#F3F4F6] border border-transparent text-[#111215] text-sm focus:outline-none focus:bg-white focus:border-[#1D42F2] transition-all placeholder:text-zinc-500"
                    />
                  </div>

                  {/* Row 3: Service Dropdown */}
                  <div className="relative">
                    <select
                      required
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                      className={`w-full appearance-none px-4 py-3.5 pr-10 rounded-xl bg-[#F3F4F6] border border-transparent text-sm focus:outline-none focus:bg-white focus:border-[#1D42F2] transition-all cursor-pointer ${
                        formData.service ? "text-[#111215]" : "text-zinc-500"
                      }`}
                    >
                      <option value="" disabled>
                        Select Service *
                      </option>
                      {services.map((svc) => (
                        <option key={svc} value={svc} className="text-[#111215]">
                          {svc}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-zinc-500 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>

                  {/* Row 4: Message Area */}
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Message *"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#F3F4F6] border border-transparent text-[#111215] text-sm focus:outline-none focus:bg-white focus:border-[#1D42F2] transition-all resize-none placeholder:text-zinc-500"
                  />

                  {/* Submit Pill + Arrow Circle */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="group inline-flex items-center gap-2.5 cursor-pointer"
                    >
                      <span className="px-7 py-3 rounded-full bg-[#C7E72B] group-hover:bg-[#1D42F2] text-[#111215] group-hover:text-white font-clash font-bold text-xs sm:text-sm transition-colors duration-300 shadow-xs">
                        Send Message
                      </span>
                      <span className="w-10 h-10 rounded-full bg-[#111215] group-hover:bg-[#1D42F2] text-white flex items-center justify-center transition-all duration-300 group-hover:translate-x-0.5">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* ——— RIGHT: INFO CARD (MAIL, PHONE NO, SOCIAL LINKS ONLY) ——— */}
            <div className="lg:col-span-5 bg-zinc-300 rounded-2xl sm:rounded-3xl p-7 sm:p-9 flex flex-col items-center justify-center text-center gap-8 text-[#111215] font-clash">
              {/* Mail */}
              <div>
                <h3 className="font-bold text-base sm:text-lg mb-1.5">Mail</h3>
                <a
                  href="mailto:hello@riyasharma.com"
                  className="text-sm sm:text-base font-medium text-[#111215]/90 hover:text-[#1D42F2] transition-colors break-all"
                >
                  hello@riyasharma.com
                </a>
              </div>

              {/* Phone Number */}
              <div>
                <h3 className="font-bold text-base sm:text-lg mb-1.5">
                  Phone Number
                </h3>
                <a
                  href="tel:+919876543210"
                  className="text-sm sm:text-base font-medium text-[#111215]/90 hover:text-[#1D42F2] transition-colors"
                >
                  +91 98765 43210
                </a>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="font-bold text-base sm:text-lg mb-3.5">
                  Social Links
                </h3>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="w-10 h-10 rounded-full bg-[#111215] hover:bg-[#1D42F2] text-[#C7E72B] hover:text-white flex items-center justify-center transition-colors duration-200"
                    >
                      {social.svg}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
