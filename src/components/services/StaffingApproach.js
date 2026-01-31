"use client";

import { useEffect, useRef, useState } from "react";
import BlueprintLine from "@/components/ui/BlueprintLine";
import IMAGES from "@/data/images";

export default function StaffingApproach() {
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
      className="relative pb-28 bg-[#0B0D10] overflow-hidden"
    >
      {/* Blueprint accent */}
      <BlueprintLine className="top-16 right-16 w-48 h-48 opacity-10 hidden md:block" />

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
            <span className="block text-[#C8A96A] text-sm tracking-[0.3em] uppercase mb-4">
              Staffing Solutions
            </span>

            <h1 className="text-4xl md:text-5xl font-playfair text-[#F6F1E8] leading-tight mb-6">
              Professional Approach <br />
              <span className="italic font-light text-[#C8A96A]">
                To Workforce Strategy
              </span>
            </h1>

            <p className="text-[#7C818A] font-manrope text-lg leading-relaxed">
              Our staffing solutions align diversified and intricate HR needs
              with our clients’ business objectives by delivering reliable,
              flexible, and strategic workforce solutions.
            </p>

            <p className="text-[#7C818A] font-manrope text-lg leading-relaxed mt-4">
              By understanding the critical link between talent strategy and
              business strategy, we enable organizations to improve operational
              efficiency, service quality, and long-term performance through
              carefully selected manpower resources.
            </p>

            <p className="text-[#7C818A] font-manrope text-lg leading-relaxed mt-4">
              We continuously enhance service quality through comprehensive
              research, workforce assessment, and innovative recruitment
              methodologies tailored to evolving industry demands.
            </p>
          </div>

          {/* Image Column */}
          <div
            className={`lg:col-span-6 transition-all duration-1000 delay-200 ${
              visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
              <img
                src={IMAGES.project3}
                alt="Staffing Strategy & Workforce Solutions"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0B0D10]/80 via-transparent to-transparent" />

              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-[#C8A96A]" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-[#C8A96A]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
