"use client";

import IMAGES from "@/data/images";
import BlueprintLine from "@/components/ui/BlueprintLine";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[1200px] md:min-h-[1000px] w-full overflow-hidden bg-[#0B0D10] flex items-center">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES.heroBg}
          alt="Architectural Detail"
          className="w-full h-full object-cover opacity-60 scale-105 animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D10] via-[#0B0D10]/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full h-full pt-20 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full py-12 lg:py-24">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col justify-center relative">
            <div className="relative bg-white/5 backdrop-blur-md border border-white/10 p-8 md:p-12 rounded-2xl overflow-hidden group">
              <BlueprintLine className="inset-0 opacity-20" />

              <div className="relative z-10">
                <span className="inline-block py-1 px-3 rounded border border-[#C8A96A]/30 bg-[#C8A96A]/10 text-[#C8A96A] text-xs font-bold tracking-widest uppercase mb-6">
                  Established 2021 • Oman
                </span>

                <h1 className="text-5xl md:text-7xl font-playfair text-[#F6F1E8] leading-[1.1] mb-6">
                  Build with{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C8A96A] to-[#F6F1E8]">
                    Precision.
                  </span>
                  <br />
                  Deliver with{" "}
                  <span className="italic font-light">Certainty.</span>
                </h1>

                <p className="text-[#7C818A] text-lg font-manrope max-w-lg mb-8 leading-relaxed">
                  We integrate high-end construction, precision engineering
                  support, and advanced access control systems to define Oman’s
                  modern infrastructure.
                </p>

                <div className="flex flex-wrap gap-4">
                  <button className="group relative px-8 py-4 bg-[#F6F1E8] text-[#0B0D10] font-manrope font-bold uppercase tracking-wider overflow-hidden">
                    <span className="relative z-10 group-hover:text-[#F6F1E8] transition-colors duration-300">
                      Start a Project
                    </span>
                    <div className="absolute inset-0 bg-[#C8A96A] transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out" />
                  </button>

                  <button className="px-8 py-4 border border-white/20 text-[#F6F1E8] font-manrope uppercase tracking-wider hover:bg-white/5 transition-all">
                    View Portfolio
                  </button>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-6 flex gap-6">
              <div className="bg-[#0B0D10]/80 backdrop-blur border border-white/10 p-6 rounded-xl flex-1 max-w-[200px]">
                <div className="text-3xl font-playfair text-[#C8A96A]">
                  45k+
                </div>
                <div className="text-xs text-[#7C818A] uppercase tracking-wider mt-1">
                  Safe Man Hours
                </div>
              </div>

              <div className="bg-[#0B0D10]/80 backdrop-blur border border-white/10 p-6 rounded-xl flex-1 max-w-[200px]">
                <div className="text-3xl font-playfair text-[#F6F1E8]">
                  12+
                </div>
                <div className="text-xs text-[#7C818A] uppercase tracking-wider mt-1">
                  Major Projects
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 hidden lg:flex flex-col justify-end pb-12">
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 shadow-2xl group cursor-pointer">
              <img
                src={IMAGES.heroSpotlight}
                alt="Project Spotlight"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-transparent opacity-90" />

              <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[#C8A96A] text-xs font-bold uppercase tracking-widest mb-2 block">
                  Featured Project
                </span>
                <h3 className="text-2xl font-playfair text-[#F6F1E8]">
                  Muscat Private Villa
                </h3>
                <div className="h-[1px] w-0 group-hover:w-full bg-[#C8A96A] mt-4 transition-all duration-700" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
