"use client";

import { MapPin, Mail, Phone } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 bg-[#08090B]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center">
          <SectionHeader
            subtitle="Get In Touch"
            title="We Love to Hear From You"
          />

          <p className="mt-6 text-[#7C818A] font-manrope text-base leading-relaxed max-w-xl">
            Reach out and let’s turn your construction, engineering, or trading
            requirements into reliable, high-quality solutions. Our team is
            ready to assist you with inquiries, proposals, and project
            discussions.
          </p>

          <div className="space-y-8 mt-10">
            {/* ADDRESS */}
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded bg-[#13161C] flex items-center justify-center text-[#C8A96A]">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="text-[#F6F1E8] text-lg font-playfair">
                  Office Address
                </h4>
                <p className="text-[#7C818A] text-sm mt-1 leading-relaxed">
                  PB – 75, PC – 414 <br />
                  Muscat, Sultanate of Oman
                </p>
              </div>
            </div>

            {/* PHONE */}
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded bg-[#13161C] flex items-center justify-center text-[#C8A96A]">
                <Phone size={20} />
              </div>
              <div>
                <h4 className="text-[#F6F1E8] text-lg font-playfair">
                  Call Us
                </h4>
                <p className="text-[#7C818A] text-sm mt-1">
                  +968 9764 3290 <br />
                  +968 2205 4899
                </p>
              </div>
            </div>

            {/* EMAIL */}
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded bg-[#13161C] flex items-center justify-center text-[#C8A96A]">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="text-[#F6F1E8] text-lg font-playfair">
                  Email Address
                </h4>
                <p className="text-[#7C818A] text-sm mt-1">
                  info@almadeenaoman.com
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="bg-[#13161C] p-8 md:p-12 rounded-2xl border border-white/5 relative overflow-hidden">
          {/* Ambient Accent */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-[#C8A96A] opacity-5 blur-[60px]" />

          <form className="relative z-10 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-xs text-[#7C818A] uppercase tracking-wider">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-[#0B0D10] border border-white/10 text-[#F6F1E8] p-4 rounded focus:outline-none focus:border-[#C8A96A] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs text-[#7C818A] uppercase tracking-wider">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full bg-[#0B0D10] border border-white/10 text-[#F6F1E8] p-4 rounded focus:outline-none focus:border-[#C8A96A] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs text-[#7C818A] uppercase tracking-wider">
                  Phone
                </label>
                <input
                  type="tel"
                  placeholder="+968"
                  className="w-full bg-[#0B0D10] border border-white/10 text-[#F6F1E8] p-4 rounded focus:outline-none focus:border-[#C8A96A] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs text-[#7C818A] uppercase tracking-wider">
                Service Required
              </label>
              <select className="w-full bg-[#0B0D10] border border-white/10 text-[#F6F1E8] p-4 rounded focus:outline-none focus:border-[#C8A96A] transition-colors">
                <option>Construction Services</option>
                <option>Engineering Support</option>
                <option>Staffing Solutions</option>
                <option>Trading Services</option>
                <option>JV Association</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs text-[#7C818A] uppercase tracking-wider">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="Tell us about your requirement..."
                className="w-full bg-[#0B0D10] border border-white/10 text-[#F6F1E8] p-4 rounded focus:outline-none focus:border-[#C8A96A] transition-colors resize-none"
              />
            </div>

            <button className="w-full bg-[#C8A96A] text-[#0B0D10] font-bold uppercase tracking-widest py-4 hover:bg-[#b09257] transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
