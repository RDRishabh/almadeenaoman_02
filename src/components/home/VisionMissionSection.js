"use client";

import { Eye, Target, Award } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

export default function VisionMission() {
  const data = [
    {
      icon: Eye,
      title: "Our Vision",
      desc:
        "To execute projects and services using advanced techniques that balance commercial efficiency and timely delivery, while maintaining the highest standards of safety for our people and the environment.",
    },
    {
      icon: Target,
      title: "Our Mission",
      desc:
        "To build long-term, value-driven relationships with our clients and partners by delivering quality solutions, adopting modern methodologies, and deploying the best available resources.",
    },
    {
      icon: Award,
      title: "Our Objective",
      desc:
        "To provide optimal and cost-effective solutions with uncompromising quality standards, ensuring exceptional service delivery and complete client satisfaction across every project.",
    },
  ];

  return (
    <section className="py-28 bg-[#0B0D10] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader subtitle="Who We Are" title="Vision & Mission" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {data.map((item, idx) => (
            <div
              key={idx}
              className="group relative bg-[#13161C] border border-white/5 rounded-xl p-10 overflow-hidden transition-all duration-500 hover:border-[#C8A96A]/50"
            >
              {/* Hover background */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0B0D10] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Icon */}
              <div className="relative z-10 w-14 h-14 mb-6 rounded-full bg-[#0B0D10] border border-white/10 flex items-center justify-center text-[#C8A96A] group-hover:bg-[#C8A96A] group-hover:text-[#0B0D10] transition-colors duration-300">
                <item.icon size={26} strokeWidth={1.5} />
              </div>

              {/* Text */}
              <div className="relative z-10">
                <h3 className="text-xl font-playfair text-[#F6F1E8] mb-4 group-hover:translate-x-1 transition-transform duration-300">
                  {item.title}
                </h3>

                <p className="text-[#7C818A] font-manrope text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* Accent line */}
              <div className="mt-8 h-[1px] w-10 bg-[#C8A96A] group-hover:w-full transition-all duration-500" />

              {/* Corner accents */}
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#C8A96A] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[#C8A96A] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
