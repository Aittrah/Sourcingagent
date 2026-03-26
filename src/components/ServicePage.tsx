import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, LucideIcon } from "lucide-react";

interface ServicePageProps {
  title: string;
  subtitle: string;
  description: string;
  features: { icon: LucideIcon; title: string; desc: string }[];
  ctaText?: string;
}

const ServicePage = ({ title, subtitle, description, features, ctaText = "Get a Free Quote" }: ServicePageProps) => {
  return (
    <Layout>
      {/* Hero Banner */}
      <section className="bg-gradient-hero py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="font-display text-3xl md:text-5xl font-extrabold text-primary-foreground mb-4">{title}</h1>
            <p className="text-orange font-semibold text-lg mb-3">{subtitle}</p>
            <p className="text-primary-foreground/70 text-lg leading-relaxed">{description}</p>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-card rounded-xl p-6 shadow-card border border-border"
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <f.icon className="h-6 w-6 text-orange" />
                </div>
                <h3 className="font-display font-bold text-foreground mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-soft-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
            Interested in this service?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Contact our team today and get a personalized sourcing solution for your business.
          </p>
          <Link to="/submit-ticket">
            <Button variant="accent" size="lg" className="rounded-full gap-2">
              {ctaText} <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default ServicePage;
