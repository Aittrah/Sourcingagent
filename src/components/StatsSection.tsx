import { motion } from "framer-motion";

const stats = [
  { value: "4,000+", label: "Global Clients" },
  { value: "10,000+", label: "Verified Sellers" },
  { value: "50+", label: "Expert Staff" },
  { value: "15+", label: "Years Experience" },
];

const StatsSection = () => {
  return (
    <section className="bg-soft-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="font-display text-3xl md:text-4xl font-extrabold text-navy mb-2">
                {stat.value}
              </div>
              <div className="text-muted-foreground text-sm font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
