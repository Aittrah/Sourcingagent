import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Users, Target, Globe, Award, ArrowRight } from "lucide-react";

const AboutUs = () => {
  return (
    <Layout>
      <section className="bg-gradient-hero py-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <h1 className="font-display text-3xl md:text-5xl font-extrabold text-primary-foreground mb-4">About Us</h1>
            <p className="text-primary-foreground/70 text-lg">
              We are a professional sourcing company based in Yiwu, China — the world's largest small commodities market.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                To make international sourcing accessible, transparent, and hassle-free for businesses of all sizes.
                We bridge the gap between global buyers and Chinese manufacturers, ensuring quality, reliability, and competitive pricing.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: Users, title: "Expert Team", desc: "50+ professionals with deep sourcing expertise." },
                { icon: Target, title: "Client Focus", desc: "Tailored solutions for every business need." },
                { icon: Globe, title: "Global Reach", desc: "Serving clients in 80+ countries worldwide." },
                { icon: Award, title: "Quality First", desc: "Rigorous QC processes at every stage." },
              ].map((item) => (
                <div key={item.title} className="bg-card rounded-xl p-6 shadow-card border border-border">
                  <item.icon className="h-8 w-8 text-orange mb-3" />
                  <h3 className="font-display font-bold text-foreground mb-1">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-soft-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-2xl font-bold text-foreground mb-4">Want to work with us?</h2>
          <Link to="/submit-ticket">
            <Button variant="accent" size="lg" className="rounded-full gap-2">
              Get Started <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default AboutUs;
