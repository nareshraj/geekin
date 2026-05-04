import {
  ArrowDownToLine,
  ArrowUpRight,
  Diamond,
  Dot,
  Sparkle,
  Sparkles,
} from "lucide-react";

import React from "react";

const Hero = () => {
  return (
    <>
      <section className="relative min-h-screen flex items-center overflow-hidden ">
        {/* BG */}
        <div className="absolute inset-0">
          <img
            src="/hero-img4.webp"
            alt="Hero image"
            className="w-full h-full object-cover bg-center opacity-40"
          />
          <div className="absolute inset-0 bg-linear-to-t from-slate-900/5 to-black/50"></div>
        </div>

        {/* Yellow dots */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(45)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full opacity-50"
              style={{
                background: "#f6e304",
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `slow-drift ${15 + Math.random() * 20}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`,
              }}></div>
          ))}
        </div>

        {/* content */}
        <div className="container px-6 pt-32 pb-20 relative z-10 ">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <div className="space-y-8">
              <div className="animate-fade-in">
                <span className="flex w-fit items-center gap-2 px-5 py-0.5 border-2 border-slate-300/15 bg-white/5 rounded-full">
                  <Sparkles size={16} color="var(--brand-color)" />
                  Canada-based MSP
                  <Dot color="var(--brand-color)" size={36} className="-mx-4" />
                  11 years in business
                  <Dot color="var(--brand-color)" size={36} className="-mx-4" />
                  North America, Europe & Australia
                </span>
              </div>

              <div>
                <h1>
                  <span className="text-(--brand-color)">Managed IT </span>that
                  powers modern businesses
                </h1>
                <p className="text-[18px]">
                  Geekin delivers reliable, secure, and proactive IT, cloud, and
                  cybersecurity services for growing organizations across
                  healthcare, professional services, retail, and other
                  industries throughout the US and Canada.
                </p>
              </div>

              {/* CTA */}
              <div className="flex gap-4">
                <button className="btn cta-brand-btn flex gap-2 items-center">
                  Schedule a Consultation <ArrowUpRight />
                </button>
                <button className="btn flex gap-2 items-center">
                  Download Checklist <ArrowDownToLine />
                </button>
              </div>
            </div>
            {/* Right Column */}

            <div>
              <img src="/ipad.webp" alt="" className="object-cover" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
