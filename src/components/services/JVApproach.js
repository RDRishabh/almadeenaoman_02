"use client";

import { useEffect, useRef, useState } from "react";
import BlueprintLine from "@/components/ui/BlueprintLine";

export default function JVApproach() {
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
    <section ref={ref} className="relative py-28 bg-[#0B0D10] overflow-hidden">
      <BlueprintLine className="top-16 right-16 w-48 h-48 opacity-10 hidden md:block" />

      <div className="max-w-5xl mx-auto px-6 text-center">
        <span className="block text-[#C8A96A] text-sm tracking-[0.3em] uppercase mb-4">
          JV Association
        </span>

        <h1
          className={`text-4xl md:text-5xl font-playfair text-[#F6F1E8] mb-8 transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Strategic Partnerships <br />
          <span className="italic font-light text-[#C8A96A]">
            Across Engineering & Infrastructure
          </span>
        </h1>

        <p
          className={`text-[#7C818A] font-manrope text-lg leading-relaxed transition-all duration-1000 delay-150 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Al Madeena Construction Services & Trading collaborates with reputed
          Indian engineering consultancies to deliver project management,
          detailed engineering, and design services across infrastructure,
          oil & gas, power plants, pipelines, refineries, petrochemicals,
          renewable energy, and utilities.
        </p>
      </div>
    </section>
  );
}
