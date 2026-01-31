import Breadcrumb from "@/components/ui/Breadcrumb";
import JVApproach from "@/components/services/JVApproach";
import JVSectors from "@/components/services/JVSectors";
import JVEngineeringAccordion from "@/components/services/JVEngineeringAccordion";

export default function JVAssociationPage() {
  return (
    <div className="pt-24">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "JV Association" },
        ]}
      />

      <JVApproach />
      <JVSectors />
      <JVEngineeringAccordion />
    </div>
  );
}
