"use client";

import { useEffect, useRef, useState } from "react";
import BlueprintLine from "@/components/ui/BlueprintLine";
import IMAGES from "@/data/images";

export default function TradingApproach() {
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
    <section ref={ref} className="relative pb-28 bg-[#0B0D10] overflow-hidden">
      <BlueprintLine className="top-16 right-16 w-48 h-48 opacity-10 hidden md:block" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Text */}
          <div
            className={`lg:col-span-6 transition-all duration-1000 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <span className="block text-[#C8A96A] text-sm tracking-[0.3em] uppercase mb-4">
              Trading Services
            </span>

            <h1 className="text-4xl md:text-5xl font-playfair text-[#F6F1E8] mb-6">
              Integrated Access <br />
              <span className="italic font-light text-[#C8A96A]">
                Control Solutions
              </span>
            </h1>

            <p className="text-[#7C818A] font-manrope text-lg leading-relaxed">
              Our Trading Division delivers a comprehensive range of access
              control and physical security solutions designed to meet the
              evolving needs of modern organizations.
            </p>

            <p className="text-[#7C818A] font-manrope text-lg leading-relaxed mt-4">
              We supply state-of-the-art technologies that integrate seamlessly
              with security infrastructure—enhancing control, efficiency, and
              safety across commercial, industrial, and residential facilities.
            </p>
          </div>

          {/* Image */}
          <div
            className={`lg:col-span-6 transition-all duration-1000 delay-200 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
              <img
                src={IMAGES.project2}
                alt="Access Control Systems"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0B0D10]/80 via-transparent to-transparent" />

              <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-[#C8A96A]" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-[#C8A96A]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
