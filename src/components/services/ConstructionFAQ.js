"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "What types of construction services do you offer?",
    a: "We provide a comprehensive range of services including residential and commercial construction, electro-mechanical works, refurbishment, maintenance, earth works, and other specialized construction services.",
  },
  {
    q: "How can I request a quote for my construction project?",
    a: "You can request a quote by contacting our team through the website or email. Once we understand your requirements, scope, and timelines, we provide a detailed and transparent estimate.",
  },
  {
    q: "What factors influence the cost of a construction project?",
    a: "Project scope, material specifications, site conditions, timelines, regulatory requirements, and safety considerations all influence the overall cost.",
  },
  {
    q: "Do you handle obtaining necessary permits?",
    a: "Yes. We assist clients in coordinating and obtaining required approvals and permits in compliance with local regulations.",
  },
  {
    q: "How long does a typical construction project take?",
    a: "Project timelines vary based on complexity, size, and approvals. We provide realistic schedules and maintain transparency throughout execution.",
  },
  {
    q: "Do you provide design services or should plans be ready?",
    a: "We can work with existing designs or provide engineering and drafting support depending on project requirements.",
  },
  {
    q: "What insurance coverage do you carry?",
    a: "We maintain comprehensive insurance coverage including workmen compensation, third-party liability, and project-specific coverage as required.",
  },
];

export default function ConstructionFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-28 bg-[#0F1116] border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-playfair text-[#F6F1E8] mb-12 text-center">
          Committed to <span className="text-[#C8A96A]">Superior Quality</span>{" "}
          and Results
        </h2>

        <div className="space-y-4">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#13161C] border border-white/5 rounded-xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex justify-between items-center p-6 text-left"
                >
                  <span className="text-[#F6F1E8] font-manrope font-medium">
                    {item.q}
                  </span>
                  <span className="text-[#C8A96A]">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                <div
                  className={`px-6 overflow-hidden transition-all duration-500 ${
                    isOpen ? "max-h-40 pb-6" : "max-h-0"
                  }`}
                >
                  <p className="text-[#7C818A] font-manrope text-sm leading-relaxed">
                    {item.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
