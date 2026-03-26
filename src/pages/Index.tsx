import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import SolutionsSection from "@/components/SolutionsSection";
import ServicesGrid from "@/components/ServicesGrid";
import CTASection from "@/components/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <StatsSection />
      <SolutionsSection />
      <ServicesGrid />
      <CTASection />
    </Layout>
  );
};

export default Index;
