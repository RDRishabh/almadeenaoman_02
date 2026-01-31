import Hero from "@/components/home/Hero";
import Capabilities from "@/components/home/Capabilities";
import ProcessTimeline from "@/components/home/ProcessTimeline";
import ProjectShowcase from "@/components/home/ProjectShowcase";
import TradingSpotlight from "@/components/home/TradingSpotlight";
import JointVenture from "@/components/home/JointVenture";
import Contact from "@/components/home/Contact";
import VisionMission from "@/components/home/VisionMissionSection";

export default function Page() {
  return (
    <div className="bg-[#0B0D10] min-h-screen text-[#F6F1E8] selection:bg-[#C8A96A]">
      
      <main>
        <Hero />
        <Capabilities />
        <ProcessTimeline />
        <VisionMission />
        <JointVenture />
        <Contact />
      </main>

    </div>
  );
}
