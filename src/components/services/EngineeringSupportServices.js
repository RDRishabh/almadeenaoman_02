import {
  Wrench,
  Building2,
  Wind,
  Zap,
  Droplets,
  Flame,
} from "lucide-react";

const SERVICES = [
  {
    title: "Mechanical (O&G)",
    desc:
      "Design, layout, and documentation of mechanical systems for oil and gas projects.",
    icon: Wrench,
  },
  {
    title: "Civil",
    desc:
      "Site plans, sections, elevations, and civil engineering drawings with accuracy.",
    icon: Building2,
  },
  {
    title: "HVAC",
    desc:
      "Heating, ventilation, and air-conditioning layouts ensuring system efficiency.",
    icon: Wind,
  },
  {
    title: "Electrical",
    desc:
      "Electrical layouts, wiring diagrams, panel schedules, and load calculations.",
    icon: Zap,
  },
  {
    title: "Plumbing",
    desc:
      "Plumbing layouts, pipe routing, equipment documentation, and compliance drawings.",
    icon: Droplets,
  },
  {
    title: "Fire Fighting",
    desc:
      "Fire protection layouts, sprinkler systems, and suppression documentation.",
    icon: Flame,
  },
];

export default function EngineeringSupportServices() {
  return (
    <section className="py-28 bg-[#0B0D10]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-playfair text-[#F6F1E8] text-center mb-6">
          Important Services We Do
        </h2>

        <p className="text-center text-[#7C818A] max-w-3xl mx-auto mb-14">
          Our engineering services cover a wide range of disciplines, ensuring
          precision, compliance, and timely delivery for every project.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={i}
                className="bg-[#13161C] border border-white/5 p-8 rounded-xl hover:border-[#C8A96A]/40 transition-all"
              >
                <Icon className="w-7 h-7 text-[#C8A96A] mb-5" />

                <h3 className="font-playfair text-xl text-[#F6F1E8] mb-3">
                  {s.title}
                </h3>

                <p className="text-[#7C818A] font-manrope text-sm leading-relaxed">
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
