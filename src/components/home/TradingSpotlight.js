"use client";

import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import IMAGES from "@/data/images";

export default function TradingSpotlight() {
  const products = [
    { name: "Auto Gate Barriers", type: "Access Control", spec: "Hydraulic / 4s Speed" },
    { name: "Speed Turnstiles", type: "Security", spec: "Biometric Integration" },
    { name: "Swing Gates", type: "Automation", spec: "Heavy Duty Industrial" },
  ];

  return (
    <section id="sectors" className="py-24 bg-[#0B0D10]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader subtitle="Trading Division" title="Security & Access" align="center" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {products.map((p, idx) => (
            <div key={idx} className="group relative bg-[#F6F1E8] rounded-2xl overflow-hidden h-[450px] cursor-pointer">
              <div className="h-3/5 overflow-hidden relative">
                <img src={IMAGES.security} alt={p.name} className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-[10px] font-bold tracking-widest uppercase">
                  {p.type}
                </div>
              </div>
              <div className="h-2/5 p-8 flex flex-col justify-between bg-white relative z-10">
                <div>
                  <h3 className="text-2xl font-playfair text-[#0B0D10] mb-2">{p.name}</h3>
                  <p className="text-[#7C818A] text-sm font-manrope">{p.spec}</p>
                </div>
                <div className="flex justify-between items-center border-t border-gray-100 pt-6">
                  <span className="text-[#0B0D10] font-bold text-xs uppercase tracking-wider">View Specs</span>
                  <div className="w-8 h-8 rounded-full bg-[#0B0D10] text-white flex items-center justify-center transform -rotate-45 group-hover:rotate-0 transition-transform duration-300">
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};