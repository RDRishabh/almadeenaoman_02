"use client";

import { useEffect, useRef, useState } from "react";
import BlueprintLine from "@/components/ui/BlueprintLine";
import IMAGES from "@/data/images";

export default function AboutOverview() {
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
      className="relative py-28 bg-[#0B0D10] overflow-hidden"
    >
      {/* Background Blueprint Accent */}
      <BlueprintLine className="top-20 left-10 w-40 h-40 opacity-10 hidden md:block" />
      <BlueprintLine className="bottom-20 right-10 w-56 h-56 opacity-10 hidden md:block" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Text Column */}
          <div
            className={`lg:col-span-6 transition-all duration-1000 ${
              visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }`}
          >
            <span className="block text-[#C8A96A] text-sm tracking-[0.3em] uppercase mb-6 font-manrope">
              Company Overview
            </span>

            <h2 className="text-4xl md:text-5xl font-playfair text-[#F6F1E8] leading-tight mb-8">
              Engineering Integrity. <br />
              <span className="italic font-light text-[#C8A96A]">
                Built Since 2021.
              </span>
            </h2>

            <div className="space-y-6 text-[#7C818A] font-manrope text-lg leading-relaxed">
              <p>
                Al Madeena Construction Service & Business was formed with a
                clear vision — to deliver innovative, safe, and high-quality
                construction solutions for complex infrastructure challenges.
              </p>

              <p>
                Our expertise spans Construction Services, Engineering Support,
                Staffing Solutions, and Trading activities, enabling us to act
                as a single, dependable partner across the project lifecycle.
              </p>

              <p>
                Backed by skilled administrative, technical, and on-ground
                teams, we execute projects with precision, accountability, and
                an uncompromising focus on safety.
              </p>

              <p>
                As an SME registered with the <strong>RIYADA Authority</strong>,
                we are deeply invested in Oman’s economic growth and long-term
                infrastructure development.
              </p>
            </div>

            {/* Micro Stats */}
            <div className="mt-10 flex flex-wrap gap-6">
              {[
                { label: "Established", value: "2021" },
                { label: "SME Registered", value: "RIYADA" },
                { label: "Core Focus", value: "Safety & Quality" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-[#13161C] border border-white/5 px-6 py-4 rounded-xl"
                >
                  <div className="text-[#C8A96A] font-playfair text-xl">
                    {item.value}
                  </div>
                  <div className="text-xs uppercase tracking-widest text-[#7C818A] mt-1">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Column */}
          <div
            className={`lg:col-span-6 relative transition-all duration-1000 delay-200 ${
              visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
              <img
                src={IMAGES.project1}
                alt="Project Collaboration"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0B0D10]/80 via-transparent to-transparent" />

              {/* Caption */}
              <div className="absolute bottom-0 left-0 w-full p-8">
                <span className="text-[#C8A96A] text-xs uppercase tracking-widest block mb-2">
                  Trusted Partnerships
                </span>
                <h3 className="text-2xl font-playfair text-[#F6F1E8]">
                  Collaboration at Every Stage
                </h3>
                <div className="h-[1px] w-0 group-hover:w-full bg-[#C8A96A] mt-4 transition-all duration-700" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
