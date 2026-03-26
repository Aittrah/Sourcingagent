import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const categories = [
  "Electronics & Gadgets", "Fashion & Apparel", "Home & Garden", "Sports & Outdoors",
  "Beauty & Personal Care", "Toys & Games", "Kitchen & Dining", "Pet Supplies",
  "Office Supplies", "Automotive Accessories", "Jewelry & Watches", "Health & Wellness",
  "Baby & Kids", "Bags & Luggage", "Tools & Hardware", "Furniture & Decor",
];

const Products = () => {
  return (
    <Layout>
      <section className="bg-gradient-hero py-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <h1 className="font-display text-3xl md:text-5xl font-extrabold text-primary-foreground mb-4">
              Product Categories
            </h1>
            <p className="text-primary-foreground/70 text-lg">
              We source across 100+ product categories. Here are some of our most popular ones.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <motion.div
                key={cat}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03, duration: 0.4 }}
                viewport={{ once: true }}
                className="bg-card rounded-xl p-5 shadow-card border border-border hover:border-orange/30 hover:shadow-elevated transition-all cursor-pointer text-center"
              >
                <h3 className="font-display font-bold text-foreground text-sm">{cat}</h3>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Can't find your category? We can source anything!</p>
            <Link to="/submit-ticket">
              <Button variant="accent" className="rounded-full gap-2">
                Tell Us What You Need <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Products;
