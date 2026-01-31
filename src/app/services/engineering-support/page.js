import Breadcrumb from "@/components/ui/Breadcrumb";
import EngineeringSupportHero from "@/components/services/EngineeringSupportHero";
import EngineeringSupportPride from "@/components/services/EngineeringSupportPride";
import EngineeringSupportServices from "@/components/services/EngineeringSupportServices";

export default function EngineeringSupportPage() {
  return (
    <div className="pt-24">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Engineering Support" },
        ]}
      />

      <EngineeringSupportHero />
      <EngineeringSupportPride />
      <EngineeringSupportServices />
    </div>
  );
}
