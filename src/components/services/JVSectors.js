const SECTORS = [
  { title: "Oil & Gas", desc: "Exploration, drilling, refining, and downstream engineering solutions." },
  { title: "Pipelines", desc: "Design, construction, inspection, and lifecycle pipeline services." },
  { title: "Storage & Depots", desc: "Secure storage, depot planning, and logistics infrastructure." },
  { title: "Power Generation", desc: "Design, installation, and maintenance of power systems." },
  { title: "Civil & Infrastructure", desc: "Civil works, utilities, and industrial infrastructure development." },
  { title: "Renewable Energy", desc: "Solar and wind projects focused on sustainability and innovation." },
];

export default function JVSectors() {
  return (
    <section className="py-24 bg-[#0F1116] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {SECTORS.map((item, idx) => (
          <div
            key={idx}
            className="bg-[#13161C] border border-white/5 p-8 rounded-xl hover:border-[#C8A96A]/40 transition-all"
          >
            <h3 className="text-xl font-playfair text-[#F6F1E8] mb-3">
              {item.title}
            </h3>
            <p className="text-[#7C818A] font-manrope text-sm leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
