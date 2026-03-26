import ServicePage from "@/components/ServicePage";
import { Camera, Image, Palette, Monitor, Video, Sparkles } from "lucide-react";

const PhotosDesigns = () => (
  <ServicePage
    title="Photos & Designs"
    subtitle="Professional Product Media"
    description="High-quality product photography and custom graphic design services to make your products stand out."
    features={[
      { icon: Camera, title: "Product Photography", desc: "Professional studio shots on white background and lifestyle settings." },
      { icon: Image, title: "Image Editing", desc: "Background removal, color correction, and retouching." },
      { icon: Palette, title: "Graphic Design", desc: "Custom packaging design, logos, and marketing materials." },
      { icon: Monitor, title: "Amazon Listings", desc: "Optimized A+ content images and infographics." },
      { icon: Video, title: "Product Videos", desc: "Short promotional videos for social media and listings." },
      { icon: Sparkles, title: "3D Rendering", desc: "Photorealistic 3D renders of your products." },
    ]}
  />
);

export default PhotosDesigns;
