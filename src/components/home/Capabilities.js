"use client";

import Link from "next/link";
import {
  Layers,
  PenTool,
  Users,
  ShieldCheck,
  Globe,
  ArrowRight,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Capabilities() {
  const services = [
    {
      icon: Layers,
      title: "Construction Services",
      desc: "Civil works, electro-mechanical installations, maintenance, refurbishment, and structural execution.",
      href: "/services/construction-services",
    },
    {
      icon: PenTool,
      title: "Engineering Support",
      desc: "Detailed drafting, as-built drawings, and CAD engineering support across multiple disciplines.",
      href: "/services/engineering-support",
    },
    {
      icon: Users,
      title: "Staffing Solutions",
      desc: "Skilled and unskilled manpower solutions aligned with project and operational requirements.",
      href: "/services/staffing-solutions",
    },
    {
      icon: ShieldCheck,
      title: "Trading Services",
      desc: "Access control and physical security systems including gate barriers, turnstiles, and automation.",
      href: "/services/trading-services",
    },
    {
      icon: Globe,
      title: "JV Association",
      desc: "Strategic joint ventures with international partners for large-scale infrastructure projects.",
      href: "/services/jv-association",
    },
  ];

  return (
    <section id="capabilities" className="py-28 bg-[#0B0D10] relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader subtitle="Our Expertise" title="Engineering Excellence" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, idx) => (
            <Link
              key={idx}
              href={s.href}
              className="group relative bg-[#13161C] border border-white/5 p-8 h-80 flex flex-col justify-between overflow-hidden rounded-lg transition-all duration-500 hover:border-[#C8A96A]/50"
            >
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0B0D10] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Icon */}
              <div className="relative z-10 w-12 h-12 rounded bg-[#0B0D10] border border-white/10 flex items-center justify-center text-[#C8A96A] group-hover:text-[#0B0D10] group-hover:bg-[#C8A96A] transition-colors duration-300">
                <s.icon size={22} strokeWidth={1.5} />
              </div>

              {/* Content */}
              <div className="relative z-10 mt-auto">
                <h3 className="text-xl font-playfair text-[#F6F1E8] mb-3 group-hover:translate-x-1 transition-transform duration-300">
                  {s.title}
                </h3>

                <p className="text-[#7C818A] font-manrope text-sm leading-relaxed mb-6">
                  {s.desc}
                </p>

                {/* CTA */}
                <div className="flex items-center gap-2 text-sm font-manrope uppercase tracking-wider text-[#C8A96A]">
                  Explore Service
                  <ArrowRight
                    size={14}
                    className="transform group-hover:translate-x-1 transition-transform"
                  />
                </div>

                <div className="mt-4 h-[1px] w-8 bg-[#C8A96A] group-hover:w-full transition-all duration-500" />
              </div>

              {/* Decorative Corners */}
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#C8A96A] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[#C8A96A] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
          ))}

          {/* CTA CARD */}
          <Link
            href="/contact"
            className="group relative bg-[#C8A96A] p-8 h-80 flex flex-col justify-center items-center text-center rounded-lg overflow-hidden"
          >
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
            <h3 className="relative z-10 text-2xl font-playfair text-[#0B0D10] mb-4">
              Have a specific request?
            </h3>
            <div className="relative z-10 flex items-center gap-2 text-[#0B0D10] font-bold uppercase tracking-wider text-sm border-b border-[#0B0D10] pb-1">
              Contact Us <ArrowRight size={16} />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
