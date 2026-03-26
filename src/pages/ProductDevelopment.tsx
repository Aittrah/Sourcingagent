import ServicePage from "@/components/ServicePage";
import { Lightbulb, Pencil, Wrench, TestTube, Factory, Rocket } from "lucide-react";

const ProductDevelopment = () => (
  <ServicePage
    title="Product Development"
    subtitle="From Idea to Reality"
    description="Turn your product ideas into market-ready goods. Our team manages the entire development process from concept to mass production."
    features={[
      { icon: Lightbulb, title: "Concept Development", desc: "We help refine your idea and assess market feasibility." },
      { icon: Pencil, title: "Design & CAD", desc: "Professional 2D/3D design and technical drawings." },
      { icon: Wrench, title: "Prototyping", desc: "Rapid prototyping with 3D printing and CNC machining." },
      { icon: TestTube, title: "Testing & Certification", desc: "Product testing and compliance certification." },
      { icon: Factory, title: "Factory Matching", desc: "We find the right manufacturer for your specific product." },
      { icon: Rocket, title: "Production Launch", desc: "Smooth transition from prototype to mass production." },
    ]}
  />
);

export default ProductDevelopment;
