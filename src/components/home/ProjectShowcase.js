"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, ArrowRight, MapPin } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import IMAGES from "@/data/images";

export default function ProjectShowcase() {
  const scrollRef = useRef(null);

  const projects = [
    { title: "Sohar Industrial Complex", category: "Construction • HVAC", location: "Sohar", img: IMAGES.project1 },
    { title: "Duqm Refinery Support", category: "Drafting • Manpower", location: "Duqm", img: IMAGES.project2 },
    { title: "Muscat Commercial HQ", category: "Fit-out • Security", location: "Muscat", img: IMAGES.project3 },
    { title: "Luxury Private Villa", category: "Turnkey Construction", location: "Muscat Hills", img: IMAGES.project4 },
  ];

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = window.innerWidth * 0.6;
      current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="projects" className="py-24 bg-[#0B0D10] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-end mb-12">
        <SectionHeader subtitle="Selected Works" title="Our Portfolio" />
        <div className="flex gap-4 mb-16">
          <button onClick={() => scroll('left')} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-[#F6F1E8] hover:bg-[#C8A96A] hover:text-[#0B0D10] transition-all">
            <ChevronLeft size={20} />
          </button>
          <button onClick={() => scroll('right')} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-[#F6F1E8] hover:bg-[#C8A96A] hover:text-[#0B0D10] transition-all">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Container */}
      <div 
        ref={scrollRef}
        className="flex gap-8 overflow-x-auto pb-12 px-6 md:px-[max(2rem,calc((100vw-80rem)/2))] scrollbar-hide snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {projects.map((p, idx) => (
          <div key={idx} className="relative min-w-[85vw] md:min-w-[60vw] lg:min-w-[50vw] h-[60vh] md:h-[70vh] rounded-2xl overflow-hidden snap-center group cursor-pointer border border-white/5">
            {/* Image */}
            <img 
              src={p.img} 
              alt={p.title} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
            />
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/40 to-transparent opacity-90 transition-opacity duration-500"></div>
            
            {/* Content */}
            <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
               <div className="flex items-center gap-4 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                 <span className="text-[#C8A96A] text-xs font-bold uppercase tracking-widest border border-[#C8A96A]/30 px-3 py-1 rounded bg-[#0B0D10]/50 backdrop-blur">
                   {p.category}
                 </span>
                 <span className="flex items-center gap-1 text-[#7C818A] text-xs font-bold uppercase tracking-widest">
                   <MapPin size={12} /> {p.location}
                 </span>
               </div>
               
               <h3 className="text-3xl md:text-5xl font-playfair text-[#F6F1E8] mb-4 group-hover:text-white transition-colors">
                 {p.title}
               </h3>
               
               <div className="h-[1px] w-12 bg-[#C8A96A] group-hover:w-full transition-all duration-700 ease-out"></div>
            </div>

            {/* View Project Button (Center) */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 scale-50 group-hover:scale-100">
              <div className="w-20 h-20 rounded-full bg-[#C8A96A]/90 backdrop-blur flex items-center justify-center text-[#0B0D10]">
                <ArrowRight size={32} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};