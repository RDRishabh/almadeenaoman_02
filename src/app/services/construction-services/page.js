import Breadcrumb from "@/components/ui/Breadcrumb";
import ConstructionApproach from "@/components/services/ConstructionApproach";
import ConstructionFAQ from "@/components/services/ConstructionFAQ";

export default function ConstructionServicesPage() {
  return (
    <div className="pt-24">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Construction Services" },
        ]}
      />

      <ConstructionApproach />
      <ConstructionFAQ />
    </div>
  );
}
