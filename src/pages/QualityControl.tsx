import ServicePage from "@/components/ServicePage";
import { Shield, Eye, ClipboardCheck, Ruler, FileText, AlertTriangle } from "lucide-react";

const QualityControl = () => (
  <ServicePage
    title="Quality Control"
    subtitle="Timely Deliveries. Uncompromised Excellence."
    description="Our QC team ensures every product meets your exact specifications through rigorous inspection protocols."
    features={[
      { icon: Eye, title: "Pre-Production Inspection", desc: "Verify raw materials and components before manufacturing begins." },
      { icon: ClipboardCheck, title: "In-Line Inspection", desc: "Monitor production quality during manufacturing to catch issues early." },
      { icon: Shield, title: "Final Inspection", desc: "Comprehensive pre-shipment inspection using AQL standards." },
      { icon: Ruler, title: "Lab Testing", desc: "Third-party lab testing for safety, compliance, and certification." },
      { icon: AlertTriangle, title: "Defect Management", desc: "Detailed defect reports with photos and corrective action plans." },
      { icon: FileText, title: "Inspection Reports", desc: "Professional reports with photos, measurements, and pass/fail status." },
    ]}
  />
);

export default QualityControl;
