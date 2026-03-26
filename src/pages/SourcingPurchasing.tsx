import ServicePage from "@/components/ServicePage";
import { Search, FileCheck, DollarSign, Handshake, Factory, Globe } from "lucide-react";

const SourcingPurchasing = () => (
  <ServicePage
    title="Sourcing & Purchasing"
    subtitle="Your One-Stop Procurement Solution"
    description="We find, verify, and negotiate with the best Chinese manufacturers so you can focus on growing your business."
    features={[
      { icon: Search, title: "Product Sourcing", desc: "We search thousands of suppliers to find the best match for your product requirements, quality standards, and budget." },
      { icon: Factory, title: "Factory Verification", desc: "On-site factory audits and verification to ensure your suppliers meet international manufacturing standards." },
      { icon: DollarSign, title: "Price Negotiation", desc: "Our local team negotiates directly in Chinese to get you the best factory prices." },
      { icon: FileCheck, title: "Sample Management", desc: "We coordinate sample production, inspection, and shipment so you can approve before bulk production." },
      { icon: Handshake, title: "Order Follow-Up", desc: "Dedicated project managers track your production progress and provide regular updates." },
      { icon: Globe, title: "International Shipping", desc: "We arrange the most cost-effective shipping method to deliver products to your doorstep." },
    ]}
  />
);

export default SourcingPurchasing;
