"use client";

import { useEffect, useRef, useState } from "react";
import BlueprintLine from "@/components/ui/BlueprintLine";
import IMAGES from "@/data/images";

export default function MissionVision() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative py-32 bg-[#0B0D10] overflow-hidden"
    >
      {/* Blueprint accents */}
      <BlueprintLine className="top-24 right-12 w-48 h-48 opacity-10 hidden md:block" />
      <BlueprintLine className="bottom-24 left-12 w-40 h-40 opacity-10 hidden md:block" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div
          className={`max-w-3xl mx-auto text-center mb-20 transition-all duration-1000 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-playfair text-[#F6F1E8] mb-6">
            Provide <span className="text-[#C8A96A]">Quality</span> Services.
          </h2>
          <p className="text-[#7C818A] font-manrope text-lg leading-relaxed">
            We specialize in a comprehensive range of construction services —
            from civil works and steel structures to electromechanical services
            and strategic trading activities within the construction industry.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Image */}
          <div
            className={`lg:col-span-7 relative transition-all duration-1000 ${
              visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
              <img
                src={IMAGES.project3}
                alt="Engineering Team Planning"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0B0D10]/80 via-transparent to-transparent" />

              {/* Corner accent */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#C8A96A]" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[#C8A96A]" />
            </div>
          </div>

          {/* Mission / Vision */}
          <div
            className={`lg:col-span-5 transition-all duration-1000 delay-200 ${
              visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }`}
          >
            <div className="space-y-10">
              {/* Mission */}
              <div className="relative bg-[#13161C] border border-white/5 p-8 rounded-2xl">
                <span className="block text-[#C8A96A] text-xs tracking-[0.3em] uppercase mb-4">
                  Our Mission
                </span>
                <p className="text-[#F6F1E8] font-manrope leading-relaxed">
                  To build long-term relationships of value with our clients and
                  partners by delivering quality solutions, leveraging the best
                  resources, and employing the latest engineering techniques.
                </p>
                <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#C8A96A]" />
              </div>

              {/* Vision */}
              <div className="relative bg-[#13161C] border border-white/5 p-8 rounded-2xl">
                <span className="block text-[#C8A96A] text-xs tracking-[0.3em] uppercase mb-4">
                  Our Vision
                </span>
                <p className="text-[#F6F1E8] font-manrope leading-relaxed">
                  To execute projects with advanced techniques that balance
                  commercial efficiency and timely delivery — while preserving
                  the highest standards of safety for our people and the
                  environment.
                </p>
                <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#C8A96A]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
