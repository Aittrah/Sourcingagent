import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const SubmitTicket = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", product: "", quantity: "", details: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Inquiry Submitted!", description: "Our team will contact you within 24 hours." });
    setForm({ name: "", email: "", phone: "", product: "", quantity: "", details: "" });
  };

  return (
    <Layout>
      <section className="bg-gradient-hero py-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <h1 className="font-display text-3xl md:text-5xl font-extrabold text-primary-foreground mb-4">
              Submit Your Inquiry
            </h1>
            <p className="text-primary-foreground/70 text-lg">
              Tell us what you're looking for and get a free sourcing plan within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Your Name *</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Email *</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Phone / WhatsApp</label>
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
                    placeholder="+1 234 567 8900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Estimated Quantity</label>
                  <input
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
                    placeholder="e.g., 500 pcs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Product Description *</label>
                <input
                  required
                  value={form.product}
                  onChange={(e) => setForm({ ...form, product: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
                  placeholder="What product are you looking for?"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Additional Details</label>
                <textarea
                  rows={4}
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:ring-2 focus:ring-ring focus:outline-none resize-none"
                  placeholder="Any specifications, links, or images you'd like to share..."
                />
              </div>
              <Button variant="accent" size="lg" type="submit" className="rounded-full gap-2 w-full md:w-auto">
                <Send className="h-5 w-5" /> Submit Inquiry
              </Button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SubmitTicket;
