"use client";

import { useEffect, useRef, useState } from "react";
import BlueprintLine from "@/components/ui/BlueprintLine";
import Link from "next/link";

const SERVICES = [
  {
    slug: "construction-services",
    title: "Construction Services",
    summary:
      "Civil works, electro-mechanical construction, refurbishment, maintenance, earth works, and specialized building solutions delivered with uncompromising safety and quality.",
    img: "/services/construction.jpg",
  },
  {
    slug: "engineering-support",
    title: "Engineering Support",
    summary:
      "Comprehensive drafting and engineering services across Civil, HVAC, Electrical, Plumbing, Fire Fighting, and Mechanical systems including construction and as-built drawings.",
    img: "/services/engineering.jpg",
  },
  {
    slug: "staffing-solutions",
    title: "Staffing Solutions",
    summary:
      "Strategic workforce solutions aligning skilled manpower with project and business needs to improve efficiency, quality, and long-term performance.",
    img: "/services/staffing.jpg",
  },
  {
    slug: "jv-association",
    title: "JV Association",
    summary:
      "Strategic partnerships with reputed Indian engineering consultancies across infrastructure, oil & gas, power plants, pipelines, and renewable energy sectors.",
    img: "/services/jv.jpg",
  },
  {
    slug: "trading-services",
    title: "Trading Services",
    summary:
      "Advanced access control and physical security solutions including automatic gate barriers, turnstiles, speed gates, swing gates, and automation systems.",
    img: "/services/trading.jpg",
  },
];

export default function ServicesLanding() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative bg-[#0B0D10] py-32 overflow-hidden"
    >
      {/* Blueprint accents */}
      <BlueprintLine className="top-20 left-12 w-40 h-40 opacity-10 hidden lg:block" />
      <BlueprintLine className="bottom-20 right-12 w-56 h-56 opacity-10 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Intro */}
        <div
          className={`max-w-3xl mx-auto text-center mb-24 transition-all duration-1000 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-12"
          }`}
        >
          <h1 className="text-4xl md:text-5xl font-playfair text-[#F6F1E8] mb-6">
            We Help Make Your Vision{" "}
            <span className="text-[#C8A96A] italic">Tangible</span>
          </h1>
          <p className="text-[#7C818A] font-manrope text-lg leading-relaxed">
            With a commitment to excellence, we deliver Construction Services,
            Engineering Support, Staffing Solutions, Joint Ventures, and Trading
            Services — executed with reliability, precision, and integrity.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 delay-150 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-12"
          }`}
        >
          {SERVICES.map((service) => (
            <div
              key={service.slug}
              className="group relative bg-[#13161C] border border-white/5 rounded-2xl overflow-hidden hover:border-[#C8A96A]/50 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.img}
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
                <p className="text-[#7C818A] font-manrope text-sm leading-relaxed mb-6">
                  {service.summary}
                </p>

                <Link
                  href={`/services/${service.slug}`}
                  className="inline-block"
                >
                  <button className="group relative px-6 py-3 bg-[#F6F1E8] text-[#0B0D10] font-manrope font-bold uppercase tracking-wider overflow-hidden text-xs">
                    <span className="relative z-10 group-hover:text-[#F6F1E8] transition-colors duration-300">
                      View More
                    </span>
                    <div className="absolute inset-0 bg-[#C8A96A] transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out" />
                  </button>
                </Link>
              </div>

              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#C8A96A] opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#C8A96A] opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
