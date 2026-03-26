import Layout from "@/components/Layout";
import { motion } from "framer-motion";

const SimplePage = ({ title, content }: { title: string; content: string }) => (
  <Layout>
    <section className="bg-gradient-hero py-20">
      <div className="container mx-auto px-4">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-3xl md:text-5xl font-extrabold text-primary-foreground">
          {title}
        </motion.h1>
      </div>
    </section>
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-3xl prose prose-lg text-muted-foreground">
        <p className="leading-relaxed whitespace-pre-line">{content}</p>
      </div>
    </section>
  </Layout>
);

export const AboutFounder = () => (
  <SimplePage
    title="About the Founder"
    content={`Our founder started YiwuSourcingAgent with a clear vision: to make China sourcing accessible to businesses worldwide.\n\nWith over 15 years of experience in international trade and deep roots in Yiwu — the world's largest wholesale market — our founder built a team of dedicated sourcing professionals who understand both Chinese manufacturing and Western business expectations.\n\nToday, YiwuSourcingAgent serves over 4,000 clients from 80+ countries, helping them source quality products at competitive prices.`}
  />
);

export const PaymentInfo = () => (
  <SimplePage
    title="Payment Information"
    content={`We accept multiple payment methods for your convenience:\n\n• Bank Wire Transfer (T/T)\n• PayPal\n• Western Union\n• Credit Card via PayPal\n• Alibaba Trade Assurance\n\nPayment Terms:\n• 30% deposit to start production\n• 70% balance before shipment\n• Flexible terms available for returning clients\n\nAll payments are processed securely and we provide official payment receipts for every transaction.`}
  />
);

export const Blog = () => (
  <SimplePage
    title="Our Blog"
    content={`Stay tuned! We're preparing valuable insights about sourcing from China, importing tips, market trends, and success stories.\n\nIn the meantime, feel free to submit an inquiry and our team will be happy to assist you.`}
  />
);

export const ImportTutorial = () => (
  <SimplePage
    title="Import from China Tutorial"
    content={`Importing from China doesn't have to be complicated. Here's a simplified overview:\n\n1. Define Your Product — Know exactly what you want, including specifications, quality standards, and target price.\n\n2. Find a Sourcing Agent — Work with a trusted agent like YiwuSourcingAgent to find verified manufacturers.\n\n3. Request Samples — Always test samples before placing bulk orders.\n\n4. Negotiate Terms — Your agent negotiates price, MOQ, and payment terms on your behalf.\n\n5. Quality Control — Inspect products before shipment to ensure they meet your standards.\n\n6. Arrange Shipping — Choose between sea, air, or rail freight based on budget and timeline.\n\n7. Customs & Delivery — Handle customs clearance and receive your goods.\n\nNeed help? Contact us for a free consultation!`}
  />
);

export const SourcingGuide = () => (
  <SimplePage
    title="Sourcing Agent Guide"
    content={`Why Use a Sourcing Agent?\n\nA sourcing agent acts as your local representative in China. Here's what we do:\n\n• Supplier Discovery — We search thousands of factories to find the best match for your needs.\n• Price Negotiation — Native language negotiation gets you better prices.\n• Quality Assurance — On-site inspections before, during, and after production.\n• Logistics Management — We handle shipping, customs documentation, and delivery.\n• Communication Bridge — We eliminate language and cultural barriers.\n\nChoosing the Right Agent:\n\n✓ Look for agents based in major sourcing hubs (Yiwu, Guangzhou, Shenzhen)\n✓ Ask for references and case studies\n✓ Ensure they have a physical office and team\n✓ Check their communication responsiveness\n✓ Verify their QC processes`}
  />
);

export const FreeGuides = () => (
  <SimplePage
    title="Free Guides"
    content={`Download our free resources to help you succeed in sourcing from China:\n\n📘 Beginner's Guide to China Sourcing\n📘 Product Quality Checklist\n📘 Shipping Methods Comparison\n📘 Amazon FBA Prep Guide\n📘 Private Label Startup Guide\n\nContact us to receive these guides directly in your inbox!`}
  />
);

export const Privacy = () => (
  <SimplePage
    title="Privacy Policy"
    content={`Your privacy is important to us. YiwuSourcingAgent collects and processes personal data in accordance with applicable data protection laws.\n\nWe collect information you provide voluntarily (name, email, phone) when you submit inquiries. This data is used solely to respond to your requests and provide our services.\n\nWe do not sell, share, or distribute your personal information to third parties without your consent.\n\nFor questions about our privacy practices, please contact us at info@yiwusourcingagent.com.`}
  />
);

export const Terms = () => (
  <SimplePage
    title="Terms of Service"
    content={`By using YiwuSourcingAgent's services, you agree to the following terms:\n\n1. Services — We act as an intermediary between buyers and Chinese manufacturers.\n2. Payments — Payment terms are agreed upon before each order.\n3. Quality — We conduct inspections but ultimate product acceptance is the buyer's responsibility.\n4. Shipping — Shipping timelines are estimates and may vary.\n5. Liability — Our liability is limited to the service fees charged.\n\nFor full terms, contact our legal team at legal@yiwusourcingagent.com.`}
  />
);
