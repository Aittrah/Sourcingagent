import ServicePage from "@/components/ServicePage";
import { Package, Barcode, Truck, FileCheck, Globe, Calculator } from "lucide-react";

const AmazonFBA = () => (
  <ServicePage
    title="Amazon FBA Service"
    subtitle="From Factory to Amazon Warehouse"
    description="Complete Amazon FBA preparation service. We source, inspect, label, package, and ship directly to Amazon fulfillment centers."
    features={[
      { icon: Package, title: "FBA Prep Service", desc: "FNSKU labeling, poly bagging, bundling, and all Amazon packaging requirements." },
      { icon: Barcode, title: "Labeling & Barcoding", desc: "Accurate FNSKU labels, suffocation warnings, and country of origin labels." },
      { icon: Truck, title: "Direct to FBA", desc: "Ship directly from our warehouse to any Amazon FBA warehouse worldwide." },
      { icon: FileCheck, title: "Product Inspection", desc: "100% inspection to ensure Amazon-ready quality standards." },
      { icon: Globe, title: "Multi-Marketplace", desc: "Support for Amazon US, UK, EU, CA, AU, and Japan marketplaces." },
      { icon: Calculator, title: "Cost Optimization", desc: "We help you minimize landed costs and maximize your profit margins." },
    ]}
  />
);

export default AmazonFBA;
