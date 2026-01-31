"use client";

import {
  Barrel,
  Fence,
  DoorOpen,
  Zap,
  ArrowLeftRight,
} from "lucide-react";

const PRODUCTS = [
  {
    title: "Automatic Gate Barriers",
    desc: "Designed for secure vehicle and pedestrian access with controlled entry and exit. Robust, reliable, and easily integrated with access control systems.",
    icon: Barrel,
  },
  {
    title: "Gate Automation",
    desc: "Automation solutions for sliding, swing, and cantilever gates featuring remote operation, access control, and advanced safety mechanisms.",
    icon: Fence,
  },
  {
    title: "Turnstiles",
    desc: "Efficient access control systems ensuring only authorized individuals enter secured areas. Customizable for diverse security requirements.",
    icon: ArrowLeftRight,
  },
  {
    title: "Speed Gates",
    desc: "High-throughput entrance solutions delivering rapid, secure access without compromising safety—ideal for commercial and industrial applications.",
    icon: Zap,
  },
  {
    title: "Swing Gates",
    desc: "Secure access solutions for residential, commercial, and industrial environments—combining functionality with aesthetic design.",
    icon: DoorOpen,
  },
];

export default function TradingProducts() {
  return (
    <section className="py-28 bg-[#0F1116] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#13161C] border border-white/5 p-8 rounded-xl hover:border-[#C8A96A]/40 transition-all duration-500"
            >
              <div className="w-12 h-12 mb-6 flex items-center justify-center rounded bg-[#0B0D10] border border-white/10 text-[#C8A96A]">
                <item.icon size={22} />
              </div>

              <h3 className="text-xl font-playfair text-[#F6F1E8] mb-4">
                {item.title}
              </h3>

              <p className="text-[#7C818A] font-manrope text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
