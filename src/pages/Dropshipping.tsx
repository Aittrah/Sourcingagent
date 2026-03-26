import ServicePage from "@/components/ServicePage";
import { Package, Globe, Zap, BarChart3, Truck, ShieldCheck } from "lucide-react";

const Dropshipping = () => (
  <ServicePage
    title="Dropshipping Service"
    subtitle="Ship Directly to Your Customers"
    description="Source products at factory prices and ship individual orders worldwide. No inventory, no risk, maximum profit."
    features={[
      { icon: Package, title: "No Minimum Order", desc: "Start with as little as 1 piece per order. Perfect for testing new products." },
      { icon: Globe, title: "Worldwide Shipping", desc: "We ship to 200+ countries with multiple shipping options." },
      { icon: Zap, title: "Fast Processing", desc: "Orders processed within 24-48 hours for quick delivery." },
      { icon: BarChart3, title: "Inventory Management", desc: "Real-time stock updates so you never oversell." },
      { icon: Truck, title: "Blind Shipping", desc: "Custom packaging with your brand — customers never know it came from China." },
      { icon: ShieldCheck, title: "Quality Checks", desc: "Every item inspected before shipping to maintain your reputation." },
    ]}
  />
);

export default Dropshipping;
