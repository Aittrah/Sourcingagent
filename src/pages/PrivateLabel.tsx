import ServicePage from "@/components/ServicePage";
import { Tag, Palette, Package, Printer, Award, Layers } from "lucide-react";

const PrivateLabel = () => (
  <ServicePage
    title="Private Label"
    subtitle="Build Your Own Brand from China"
    description="Custom branding, packaging design, and product personalization — launch your own branded products with our end-to-end private label service."
    features={[
      { icon: Tag, title: "Custom Branding", desc: "Logo printing, embossing, and custom labels on your products." },
      { icon: Palette, title: "Packaging Design", desc: "Professional packaging design that elevates your brand." },
      { icon: Package, title: "Custom Packaging", desc: "Gift boxes, mailer boxes, poly bags — all customized to your specs." },
      { icon: Printer, title: "Product Inserts", desc: "Thank you cards, instruction manuals, and marketing materials." },
      { icon: Award, title: "Brand Registration", desc: "Guidance on trademark registration and brand protection." },
      { icon: Layers, title: "Product Customization", desc: "Color, material, size modifications to make products uniquely yours." },
    ]}
  />
);

export default PrivateLabel;
