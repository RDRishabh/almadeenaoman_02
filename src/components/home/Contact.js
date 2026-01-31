"use client";
import { MapPin, Mail, Phone } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 bg-[#08090B]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="flex flex-col justify-center">
          <SectionHeader subtitle="Get In Touch" title="Start Your Project" />
          <div className="space-y-8 mt-4">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded bg-[#13161C] flex items-center justify-center text-[#C8A96A]">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="text-[#F6F1E8] text-lg font-playfair">Headquarters</h4>
                <p className="text-[#7C818A] text-sm mt-1">PO Box 123, PC 111<br/>Muscat, Sultanate of Oman</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded bg-[#13161C] flex items-center justify-center text-[#C8A96A]">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="text-[#F6F1E8] text-lg font-playfair">Email Us</h4>
                <p className="text-[#7C818A] text-sm mt-1">info@almadeena.om<br/>tenders@almadeena.om</p>
              </div>
            </div>
             <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded bg-[#13161C] flex items-center justify-center text-[#C8A96A]">
                <Phone size={20} />
              </div>
              <div>
                <h4 className="text-[#F6F1E8] text-lg font-playfair">Call Us</h4>
                <p className="text-[#7C818A] text-sm mt-1">+968 2400 0000<br/>Sunday - Thursday, 8am - 5pm</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#13161C] p-8 md:p-12 rounded-2xl border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#C8A96A] opacity-5 blur-[50px]"></div>
          <form className="relative z-10 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs text-[#7C818A] uppercase tracking-wider">Name</label>
                <input type="text" className="w-full bg-[#0B0D10] border border-white/10 text-[#F6F1E8] p-4 rounded focus:outline-none focus:border-[#C8A96A] transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-[#7C818A] uppercase tracking-wider">Company</label>
                <input type="text" className="w-full bg-[#0B0D10] border border-white/10 text-[#F6F1E8] p-4 rounded focus:outline-none focus:border-[#C8A96A] transition-colors" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs text-[#7C818A] uppercase tracking-wider">Service Required</label>
              <select className="w-full bg-[#0B0D10] border border-white/10 text-[#F6F1E8] p-4 rounded focus:outline-none focus:border-[#C8A96A] transition-colors">
                <option>Construction</option>
                <option>Engineering Support (Drafting)</option>
                <option>Security Systems Trading</option>
                <option>Manpower</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs text-[#7C818A] uppercase tracking-wider">Message</label>
              <textarea rows="4" className="w-full bg-[#0B0D10] border border-white/10 text-[#F6F1E8] p-4 rounded focus:outline-none focus:border-[#C8A96A] transition-colors"></textarea>
            </div>
            <button className="w-full bg-[#C8A96A] text-[#0B0D10] font-bold uppercase tracking-widest py-4 hover:bg-[#b09257] transition-colors">
              Submit Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};