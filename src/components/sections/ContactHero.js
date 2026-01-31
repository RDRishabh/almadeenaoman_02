"use client";

import { useEffect, useRef, useState } from "react";

export default function ContactHero() {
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
      className="py-12 md:py-24 pt-42 px-6 bg-[#0B0D10] border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        <h1
          className={`text-4xl md:text-5xl font-playfair text-[#F6F1E8] mb-6 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          We Love to Hear From You
        </h1>

        <p
          className={`max-w-3xl text-[#7C818A] font-manrope leading-relaxed transition-all duration-700 delay-100 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Reach out to us and let’s turn your construction, engineering, and
          trading requirements into reliable, well-executed solutions. Use the
          form below to connect with our team — we’re ready to assist you.
        </p>
      </div>
    </section>
  );
}
