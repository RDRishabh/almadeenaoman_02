import Breadcrumb from "@/components/ui/Breadcrumb";
import TradingApproach from "@/components/services/TradingApproach";
import TradingProducts from "@/components/services/TradingProducts";
    
export default function TradingServicesPage() {
  return (
    <div className="pt-24">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Trading Services" },
        ]}
      />

      <TradingApproach />
      <TradingProducts />
      {/* Add Trading FAQ or Process section below if needed */}
    </div>
  );
}
