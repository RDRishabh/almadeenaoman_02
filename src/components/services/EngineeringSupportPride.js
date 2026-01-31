"use client";
import IMAGES from "@/data/images";
export default function EngineeringSupportPride() {
  return (
    <section className="pb-28 bg-[#0B0D10] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
        {/* Text */}
        <div>
          <h2 className="text-3xl md:text-4xl font-playfair text-[#F6F1E8] mb-6">
            We Proud What We Do
          </h2>

          <p className="text-[#7C818A] font-manrope leading-relaxed mb-8">
            Our team of highly skilled engineering professionals specializes in
            producing accurate, detail-oriented drawings that comply with
            industry standards and project-specific requirements. We deliver
            clarity, constructability, and technical confidence.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#C8A96A] text-[#0B0D10] px-6 py-3 rounded-full font-medium hover:opacity-90 transition"
          >
            Contact Us Now
          </a>
        </div>

        {/* Image */}
        <div className="relative">
          <div className="absolute -inset-4 border border-white/10 rounded-xl -z-10" />
          <img
            src={IMAGES.project2}
            alt="Engineering Drafting"
            className="rounded-xl border border-white/10"
          />
        </div>
      </div>
    </section>
  );
}
