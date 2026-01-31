"use client";

import { Layers, PenTool, ShieldCheck, Users, Globe, ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Capabilities() {
  const services = [
    { icon: Layers, title: "Construction", desc: "Civil works, electro-mechanical installations, and structural execution." },
    { icon: PenTool, title: "Drafting & As-Built", desc: "Complete CAD engineering support for HVAC, electrical, and plumbing." },
    { icon: ShieldCheck, title: "Security Systems", desc: "Gate barriers, turnstiles, and automated access control trading." },
    { icon: Users, title: "Staffing Solutions", desc: "Providing skilled manpower for complex engineering deliverables." },
    { icon: Globe, title: "JV Partnerships", desc: "Strategic international associations for large-scale infrastructure." },
  ];

  return (
    <section id="capabilities" className="py-24 bg-[#0B0D10] relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader subtitle="Our Expertise" title="Engineering Excellence" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, idx) => (
            <div key={idx} className="group relative bg-[#13161C] border border-white/5 p-8 h-80 flex flex-col justify-between overflow-hidden hover:border-[#C8A96A]/50 transition-colors duration-500 rounded-lg">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0B0D10] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 w-12 h-12 rounded bg-[#0B0D10] border border-white/10 flex items-center justify-center text-[#C8A96A] group-hover:text-[#F6F1E8] group-hover:bg-[#C8A96A] transition-colors duration-300">
                <s.icon size={24} strokeWidth={1.5} />
              </div>
              <div className="relative z-10 mt-auto">
                <h3 className="text-xl font-playfair text-[#F6F1E8] mb-3 group-hover:translate-x-2 transition-transform duration-300">{s.title}</h3>
                <p className="text-[#7C818A] font-manrope text-sm leading-relaxed mb-4">{s.desc}</p>
                <div className="w-8 h-[1px] bg-[#C8A96A] group-hover:w-full transition-all duration-500"></div>
              </div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#C8A96A] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[#C8A96A] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
          <div className="group relative bg-[#C8A96A] p-8 h-80 flex flex-col justify-center items-center text-center rounded-lg cursor-pointer overflow-hidden">
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
            <h3 className="relative z-10 text-2xl font-playfair text-[#0B0D10] mb-4">Have a specific request?</h3>
            <button className="relative z-10 flex items-center gap-2 text-[#0B0D10] font-bold uppercase tracking-wider text-sm border-b border-[#0B0D10] pb-1">
              Contact Us <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};