"use client";

import { useEffect, useRef, useState } from "react";
import BlueprintLine from "@/components/ui/BlueprintLine";
import IMAGES from "@/data/images";

const SERVICES = [
  {
    title: "Construction Services",
    desc: "Civil works, electro-mechanical construction, refurbishment, earth works, and specialized building solutions executed with uncompromising quality and safety standards.",
    img: "/services-construction.jpg",
  },
  {
    title: "Engineering Support",
    desc: "Comprehensive drafting and engineering support across Civil, HVAC, Electrical, Plumbing, Fire Fighting, and Mechanical systems including construction and as-built drawings.",
    img: "/services-engineering.jpg",
  },
  {
    title: "Trading Services",
    desc: "Advanced access control and security solutions including gate barriers, automation systems, turnstiles, speed gates, swing gates, and integrated technologies.",
    img: "/services-trading.jpg",
  },
];

export default function ServicesOverview() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.25 }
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
      <BlueprintLine className="top-24 left-10 w-48 h-48 opacity-10 hidden lg:block" />
      <BlueprintLine className="bottom-24 right-10 w-56 h-56 opacity-10 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Narrative Panel */}
          <div
            className={`lg:col-span-4 transition-all duration-1000 ${
              visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }`}
          >
            <div className="sticky top-32">
              <h2 className="text-4xl md:text-5xl font-playfair text-[#F6F1E8] leading-tight mb-8">
                We Make the <br />
                <span className="text-[#C8A96A] italic font-light">
                  Future in Construction.
                </span>
              </h2>

              <p className="text-[#7C818A] font-manrope text-lg leading-relaxed mb-10">
                As a distinguished service provider, we excel in Construction
                Services, Staffing Solutions, Engineering Support, and Trading
                Activities — delivering reliability, precision, and expertise
                across every engagement.
              </p>

              <div className="h-[1px] w-24 bg-[#C8A96A]" />
            </div>
          </div>

          {/* Services Grid */}
          <div
            className={`lg:col-span-8 transition-all duration-1000 delay-200 ${
              visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {SERVICES.map((service, idx) => (
                <div
                  key={idx}
                  className="group relative bg-[#13161C] border border-white/5 rounded-2xl overflow-hidden hover:border-[#C8A96A]/50 transition-all duration-500"
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={IMAGES.project4}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/90 via-[#0B0D10]/40 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <h3 className="text-xl font-playfair text-[#F6F1E8] mb-4">
                      {service.title}
                    </h3>
                    <p className="text-[#7C818A] font-manrope text-sm leading-relaxed">
                      {service.desc}
                    </p>
                  </div>

                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#C8A96A] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#C8A96A] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
