"use client";

export default function JointVenture() {
  return (
    <section id="partners" className="py-32 bg-[#0B0D10] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
         <svg viewBox="0 0 1000 500" className="w-full h-full fill-[#7C818A]">
           <circle cx="650" cy="250" r="150" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="5 5" className="animate-spin-slow" />
         </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
        <span className="text-[#C8A96A] text-sm font-bold tracking-[0.3em] uppercase mb-4 block animate-pulse">Global Connections</span>
        <h2 className="text-4xl md:text-6xl font-playfair text-[#F6F1E8] mb-8">
          JV Association & <br/>International Partnerships
        </h2>
        <p className="text-[#7C818A] text-lg font-manrope mb-12 max-w-2xl mx-auto">
          Bridging expertise between Oman and India. We facilitate Engineering, Procurement, and Project Management for pipelines, power, and renewables.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {["Oil & Gas", "Renewables", "Infrastructure", "Power Plants"].map((tag) => (
             <span key={tag} className="px-6 py-2 rounded-full border border-white/10 text-[#F6F1E8] text-sm hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors cursor-default">
               {tag}
             </span>
          ))}
        </div>
        <div className="mt-16 flex justify-center items-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="text-2xl font-playfair text-white">ORPIC</div>
          <div className="text-2xl font-playfair text-white">OQ</div>
          <div className="text-2xl font-playfair text-white">PDO</div>
        </div>
      </div>
    </section>
  );
};