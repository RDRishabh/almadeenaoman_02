"use client";

import {
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

export default function ContactForm() {
  return (
    <section className="py-12 md:py-28 bg-[#0B0D10]">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-16">
        {/* FORM */}
        <div className="lg:col-span-2">
          <form className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <input
                type="text"
                placeholder="Name"
                className="bg-[#13161C] border border-white/10 px-4 py-3 text-[#F6F1E8] placeholder-[#7C818A] rounded-md focus:outline-none focus:border-[#C8A96A]"
              />
              <input
                type="email"
                placeholder="Email"
                className="bg-[#13161C] border border-white/10 px-4 py-3 text-[#F6F1E8] placeholder-[#7C818A] rounded-md focus:outline-none focus:border-[#C8A96A]"
              />
              <input
                type="tel"
                placeholder="Phone"
                className="bg-[#13161C] border border-white/10 px-4 py-3 text-[#F6F1E8] placeholder-[#7C818A] rounded-md focus:outline-none focus:border-[#C8A96A]"
              />
            </div>

            <textarea
              rows={6}
              placeholder="Message"
              className="w-full bg-[#13161C] border border-white/10 px-4 py-3 text-[#F6F1E8] placeholder-[#7C818A] rounded-md focus:outline-none focus:border-[#C8A96A]"
            />

            <button
              type="submit"
              className="inline-flex items-center justify-center bg-[#C8A96A] text-[#0B0D10] px-10 py-3 rounded-full font-medium hover:opacity-90 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* CONTACT DETAILS */}
        <div className="space-y-8">
          <h3 className="text-lg font-manrope tracking-wider text-[#F6F1E8]">
            CONTACT DETAILS
          </h3>

          <div className="flex items-start gap-4">
            <MapPin className="text-[#C8A96A] w-5 h-5 mt-1" />
            <p className="text-[#7C818A] font-manrope text-sm leading-relaxed">
              PB – 75, PC – 414, Muscat,
              <br />
              Sultanate of Oman
            </p>
          </div>

          <div className="flex items-start gap-4">
            <Phone className="text-[#C8A96A] w-5 h-5 mt-1" />
            <p className="text-[#7C818A] font-manrope text-sm leading-relaxed">
              +968 9764 3290
              <br />
              2205 4899
            </p>
          </div>

          <div className="flex items-start gap-4">
            <Mail className="text-[#C8A96A] w-5 h-5 mt-1" />
            <p className="text-[#7C818A] font-manrope text-sm">
              info@almadeenaoman.com
            </p>
          </div>

          <p className="text-[#7C818A] font-manrope text-sm leading-relaxed pt-4 border-t border-white/5">
            Our team typically responds within one business day. For urgent
            inquiries related to ongoing projects, please contact us directly
            via phone.
          </p>
        </div>
      </div>
    </section>
  );
}
