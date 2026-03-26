import ServicePage from "@/components/ServicePage";
import { Wrench, Package, Ruler, Globe, Shield, HeadphonesIcon } from "lucide-react";

const ExtraService = () => (
  <ServicePage
    title="Extra Services"
    subtitle="Value-Added Support"
    description="Beyond sourcing — we offer a range of additional services to ensure your products are market-ready."
    features={[
      { icon: Wrench, title: "Product Assembly", desc: "Combine components from different suppliers into finished goods." },
      { icon: Package, title: "Repackaging", desc: "Custom packaging and bundling for retail or e-commerce." },
      { icon: Ruler, title: "Product Testing", desc: "Compliance testing and certification for international markets." },
      { icon: Globe, title: "Market Research", desc: "Trending product analysis and competitor research." },
      { icon: Shield, title: "IP Protection", desc: "Trademark guidance and supplier NDA management." },
      { icon: HeadphonesIcon, title: "Dedicated Support", desc: "Personal account manager for ongoing projects." },
    ]}
  />
);

export default ExtraService;
