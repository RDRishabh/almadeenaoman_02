import Breadcrumb from "@/components/ui/Breadcrumb";
import StaffingApproach from "@/components/services/StaffingApproach";
import ConstructionFAQ from "@/components/services/ConstructionFAQ";

export default function StaffingSolutionsPage() {
  return (
    <div className="pt-24">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Staffing Solutions" },
        ]}
      />

      <StaffingApproach />
      <ConstructionFAQ />
      {/* Add Staffing FAQ or Process section below if needed */}
    </div>
  );
}
