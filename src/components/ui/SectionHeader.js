import useOnScreen from "@/hooks/useOnScreen";

export default function SectionHeader({ subtitle, title, align = "left", theme = "dark" }) {
  const [ref, isVisible] = useOnScreen({ threshold: 0.5 });
  const textColor = theme === "light" ? "text-[#0B0D10]" : "text-[#F6F1E8]";

  return (
    <div
      ref={ref}
      className={`mb-16 ${align === "center" ? "text-center" : "text-left"}
      transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <span className="block text-[#C8A96A] text-sm tracking-[0.2em] uppercase mb-4">
        {subtitle}
      </span>
      <h2 className={`text-4xl md:text-5xl font-playfair ${textColor}`}>
        {title}
      </h2>
    </div>
  );
}
