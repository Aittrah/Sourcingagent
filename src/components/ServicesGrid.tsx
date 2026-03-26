import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search, Truck, Camera, Package, Tag, Lightbulb, Shield, CreditCard,
} from "lucide-react";

const services = [
  { icon: Search, title: "Sourcing & Purchasing", desc: "Find the best manufacturers and negotiate the best prices.", to: "/sourcing-purchasing" },
  { icon: Truck, title: "Shipping & Logistics", desc: "Sea, air, rail freight and door-to-door delivery worldwide.", to: "/shipping-logistics" },
  { icon: Camera, title: "Photos & Designs", desc: "Professional product photography and custom design services.", to: "/photos-designs" },
  { icon: Package, title: "Amazon FBA Prep", desc: "Labeling, packaging, and shipping directly to Amazon warehouses.", to: "/amazon-fba" },
  { icon: Tag, title: "Private Label", desc: "Custom branding, packaging, and product personalization.", to: "/private-label" },
  { icon: Lightbulb, title: "Product Development", desc: "From concept to prototype to mass production.", to: "/product-development" },
  { icon: Shield, title: "Quality Control", desc: "Pre-shipment inspections and factory audits.", to: "/quality-control" },
  { icon: CreditCard, title: "Payment Terms", desc: "Flexible credit and secure payment options.", to: "/payment-terms" },
];

const ServicesGrid = () => {
  return (
    <section className="py-20 bg-soft-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Full-Service Sourcing Platform
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to import from China, all in one place.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              viewport={{ once: true }}
            >
              <Link
                to={svc.to}
                className="group block bg-card rounded-xl p-6 shadow-card hover:shadow-elevated transition-all duration-300 h-full border border-border hover:border-orange/30"
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <svc.icon className="h-6 w-6 text-orange group-hover:text-accent-foreground transition-colors" />
                </div>
                <h3 className="font-display font-bold text-foreground mb-2">{svc.title}</h3>
                <p className="text-muted-foreground text-sm">{svc.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
