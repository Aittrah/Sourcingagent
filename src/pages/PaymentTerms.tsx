import ServicePage from "@/components/ServicePage";
import { CreditCard, Shield, Clock, FileText, Wallet, Handshake } from "lucide-react";

const PaymentTerms = () => (
  <ServicePage
    title="Credit Payment Terms"
    subtitle="Flexible Financing Options"
    description="We offer flexible payment terms to help you manage cash flow and scale your importing business."
    features={[
      { icon: CreditCard, title: "Credit Terms", desc: "Up to 60-day payment terms for qualified clients." },
      { icon: Shield, title: "Secure Payments", desc: "All transactions protected through secure payment gateways." },
      { icon: Clock, title: "Milestone Payments", desc: "Pay in stages — deposit, production, and balance before shipment." },
      { icon: FileText, title: "Payment Plans", desc: "Custom payment schedules tailored to your order size." },
      { icon: Wallet, title: "Multiple Methods", desc: "Wire transfer, PayPal, credit cards, and more." },
      { icon: Handshake, title: "Trade Assurance", desc: "Your payments are protected until you confirm delivery." },
    ]}
  />
);

export default PaymentTerms;
