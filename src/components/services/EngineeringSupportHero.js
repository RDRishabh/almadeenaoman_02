"use client";

import { useEffect, useRef, useState } from "react";
import IMAGES from "@/data/images";

export default function EngineeringSupportHero() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold: 0.3 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="pb-24 bg-[#0B0D10] border-b border-white/5">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h1
          className={`text-4xl md:text-5xl font-playfair text-[#F6F1E8] mb-6 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Engineering Support
        </h1>

        <p
          className={`max-w-4xl mx-auto text-[#7C818A] font-manrope leading-relaxed transition-all duration-700 delay-100 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          At Engineering Support Division, we deliver precision-driven engineering
          services across CIVIL, HVAC, ELECTRICAL, PLUMBING, FIRE FIGHTING, and
          MECHANICAL (O&G), supporting both Construction and As-Built drawings.
        </p>

        <div className="mt-12 rounded-xl overflow-hidden border border-white/10">
          <img
            src={IMAGES.project1}
            alt="Engineering Support"
            className="w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
