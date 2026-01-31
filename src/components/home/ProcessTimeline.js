"use client";

import { useState } from "react";
import React from "react";
import { Ruler, PenTool, HardHat, Layers, CheckCircle2, ChevronRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import BlueprintLine from "@/components/ui/BlueprintLine";

export default function ProcessTimeline() {
  const [activeStep, setActiveStep] = useState(0);
  
  const steps = [
    { num: "01", title: "Survey & Analysis", desc: "We begin with rigorous site assessments and feasibility studies to ensure structural integrity and compliance.", icon: Ruler },
    { num: "02", title: "Design Support", desc: "Our engineering team develops precise CAD drafts, as-built drawings, and technical specifications for approval.", icon: PenTool },
    { num: "03", title: "Mobilization", desc: "Rapid deployment of skilled manpower, safety barriers, and machinery to the site.", icon: HardHat },
    { num: "04", title: "Execution", desc: "Precision construction, electromechanical installation, and rigorous quality control at every milestone.", icon: Layers },
    { num: "05", title: "Handover", desc: "Final testing, commissioning, and delivery of comprehensive documentation and keys.", icon: CheckCircle2 },
  ];

  return (
    <section id="process" className="py-24 bg-[#0F1116] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader subtitle="The Framework" title="Process & Methodology" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Interactive Steps List */}
          <div className="lg:col-span-5 space-y-4">
            {steps.map((step, idx) => (
              <div 
                key={idx}
                onMouseEnter={() => setActiveStep(idx)}
                className={`group p-6 rounded-xl cursor-pointer border transition-all duration-500 relative overflow-hidden ${
                  activeStep === idx 
                    ? 'bg-[#1A1D24] border-[#C8A96A] shadow-lg shadow-[#C8A96A]/5' 
                    : 'bg-transparent border-white/5 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className={`text-sm font-bold font-manrope transition-colors duration-300 ${activeStep === idx ? 'text-[#C8A96A]' : 'text-[#7C818A]'}`}>
                      {step.num}
                    </span>
                    <h3 className={`text-xl font-playfair transition-colors duration-300 ${activeStep === idx ? 'text-[#F6F1E8]' : 'text-[#7C818A]'}`}>
                      {step.title}
                    </h3>
                  </div>
                  {activeStep === idx && <ChevronRight size={16} className="text-[#C8A96A] animate-pulse" />}
                </div>
                
                {/* Expandable Description for Mobile (Always visible if active on desktop for better ux) */}
                <div className={`overflow-hidden transition-all duration-500 ${activeStep === idx ? 'max-h-24 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
                   <p className="text-[#7C818A] text-sm leading-relaxed pl-8 border-l border-[#C8A96A]/20">
                     {step.desc}
                   </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Visual Preview Card */}
          <div className="lg:col-span-7 relative h-[500px] lg:h-[600px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
             {/* Background Layers */}
             <div className="absolute inset-0 bg-[#0B0D10]"></div>
             <BlueprintLine className="inset-0 opacity-10" />
             
             {/* Dynamic Content */}
             <div className="absolute inset-0 flex flex-col justify-center items-center p-12 text-center transition-all duration-700 ease-in-out" key={activeStep}>
                
                {/* Large Icon Background */}
                <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
                  {React.createElement(steps[activeStep].icon, { size: 400, strokeWidth: 0.5 })}
                </div>

                <div className="relative z-10 w-24 h-24 rounded-full border border-[#C8A96A] flex items-center justify-center bg-[#0B0D10] mb-8 animate-fade-in-up">
                  {React.createElement(steps[activeStep].icon, { size: 40, className: "text-[#C8A96A]" })}
                </div>
                
                <h3 className="relative z-10 text-4xl md:text-5xl font-playfair text-[#F6F1E8] mb-6 animate-fade-in-up delay-100">
                  {steps[activeStep].title}
                </h3>
                
                <p className="relative z-10 text-lg text-[#7C818A] max-w-md mx-auto font-manrope leading-relaxed animate-fade-in-up delay-200">
                  {steps[activeStep].desc}
                </p>

                <div className="relative z-10 mt-12 flex gap-2">
                   {steps.map((_, i) => (
                     <div key={i} className={`h-1 rounded-full transition-all duration-500 ${activeStep === i ? 'w-12 bg-[#C8A96A]' : 'w-2 bg-white/20'}`} />
                   ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};