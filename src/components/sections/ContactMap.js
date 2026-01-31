export default function ContactMap() {
  return (
    <section className="bg-[#0B0D10] border-t border-white/5 max-w-7xl mx-auto pb-24 px-6 md:px-0">
      <iframe
        src="https://www.google.com/maps?q=23°34'58.4%22N%2058°20'07.4%22E&output=embed"
        className="w-full h-[420px] border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
}
