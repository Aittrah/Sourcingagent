import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import SolutionsSection from "@/components/SolutionsSection";
import ServicesGrid from "@/components/ServicesGrid";
import TrustedClients from "@/components/TrustedClients";
import BusinessLicense from "@/components/BusinessLicense";
import CTASection from "@/components/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <StatsSection />
      <SolutionsSection />
      <ServicesGrid />
      <TrustedClients />
      <BusinessLicense />
      <CTASection />
    </Layout>
  );
};

export default Index;
