import AboutOverview from "@/components/about/AboutOverview";
import HSESection from "@/components/about/HSESection";
import MissionVision from "@/components/about/MissionVision";
import ServicesOverview from "@/components/about/ServicesOverview";

export default function Page() {
  return (
    <div className="bg-[#0B0D10] min-h-screen text-[#F6F1E8] selection:bg-[#C8A96A]">
      
      <main>
        <AboutOverview />
        <HSESection />
        <MissionVision />
        <ServicesOverview />
      </main>

    </div>
  );
}
