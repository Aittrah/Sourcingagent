import ServicePage from "@/components/ServicePage";
import { Truck, Ship, Plane, Train, MapPin, Calculator } from "lucide-react";

const ShippingLogistics = () => (
  <ServicePage
    title="Shipping & Logistics"
    subtitle="Global Delivery Solutions"
    description="Sea freight, air freight, rail, and express shipping. We find the most cost-effective route to deliver your products worldwide."
    features={[
      { icon: Ship, title: "Sea Freight", desc: "FCL and LCL ocean shipping to major ports worldwide." },
      { icon: Plane, title: "Air Freight", desc: "Fast air cargo for time-sensitive shipments." },
      { icon: Train, title: "Rail Freight", desc: "Cost-effective China-Europe rail service." },
      { icon: Truck, title: "Door-to-Door", desc: "Complete delivery from factory to your warehouse." },
      { icon: MapPin, title: "Cargo Consolidation", desc: "Combine orders from multiple suppliers into one shipment." },
      { icon: Calculator, title: "Customs Clearance", desc: "Documentation and customs brokerage support." },
    ]}
  />
);

export default ShippingLogistics;
