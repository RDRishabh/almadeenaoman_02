"use client";

import { useEffect, useRef, useState } from "react";
import BlueprintLine from "@/components/ui/BlueprintLine";
import IMAGES from "@/data/images";

export default function HSESection() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.35 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative py-28 bg-[#0B0D10] overflow-hidden"
    >
      {/* Blueprint accents */}
      <BlueprintLine className="top-24 left-12 w-40 h-40 opacity-10 hidden md:block" />
      <BlueprintLine className="bottom-24 right-12 w-56 h-56 opacity-10 hidden md:block" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Image Column */}
          <div
            className={`lg:col-span-6 relative transition-all duration-1000 ${
              visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
              <img
                src={IMAGES.project2}
                alt="Health Safety Environment"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D10]/85 via-[#0B0D10]/40 to-transparent" />

              {/* Floating Tag */}
              <div className="absolute top-6 left-6 bg-[#C8A96A]/90 text-[#0B0D10] px-4 py-2 text-xs font-bold tracking-widest uppercase rounded-full">
                HSE Commitment
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div
            className={`lg:col-span-6 transition-all duration-1000 delay-200 ${
              visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }`}
          >
            <span className="block text-[#C8A96A] text-sm tracking-[0.3em] uppercase mb-6 font-manrope">
              Health, Safety & Environment
            </span>

            <h2 className="text-4xl md:text-5xl font-playfair text-[#F6F1E8] leading-tight mb-10">
              Built on Discipline. <br />
              <span className="italic font-light text-[#C8A96A]">
                Driven by Responsibility.
              </span>
            </h2>

            <div className="space-y-8">
              {/* Health */}
              <div className="relative bg-[#13161C] border border-white/5 p-6 rounded-xl">
                <h3 className="text-xl font-playfair text-[#F6F1E8] mb-2">
                  Health
                </h3>
                <p className="text-[#7C818A] font-manrope leading-relaxed">
                  We foster a healthy, supportive work environment that promotes
                  physical well-being, mental resilience, and long-term employee
                  engagement across all project sites.
                </p>
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#C8A96A]" />
              </div>

              {/* Safety */}
              <div className="relative bg-[#13161C] border border-white/5 p-6 rounded-xl">
                <h3 className="text-xl font-playfair text-[#F6F1E8] mb-2">
                  Safety
                </h3>
                <p className="text-[#7C818A] font-manrope leading-relaxed">
                  Safety is an investment, not a cost. Every incident is treated
                  as preventable through planning, training, and uncompromising
                  compliance with safety protocols.
                </p>
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#C8A96A]" />
              </div>

              {/* Environment */}
              <div className="relative bg-[#13161C] border border-white/5 p-6 rounded-xl">
                <h3 className="text-xl font-playfair text-[#F6F1E8] mb-2">
                  Environment
                </h3>
                <p className="text-[#7C818A] font-manrope leading-relaxed">
                  We actively minimize environmental impact by promoting energy
                  efficiency, responsible material usage, and recycling-driven
                  processes in partnership with our clients.
                </p>
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#C8A96A]" />
              </div>
            </div>

            {/* CTA */}
            <div className="mt-12">
              <button className="group relative px-8 py-4 bg-[#F6F1E8] text-[#0B0D10] font-manrope font-bold uppercase tracking-wider overflow-hidden">
                <span className="relative z-10 group-hover:text-[#F6F1E8] transition-colors duration-300">
                  View Our Services
                </span>
                <div className="absolute inset-0 bg-[#C8A96A] transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
