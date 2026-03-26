import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import amazonImg from "@/assets/amazon-fba.jpg";
import dropshipImg from "@/assets/dropshipping.jpg";
import qcImg from "@/assets/quality-control.jpg";

const solutions = [
  {
    title: "Tailored for Amazon Sellers",
    subtitle: "Trusted by top Amazon trainers",
    description:
      "We provide customized solutions to enhance your brand, like logo printing, personalized packaging, and product upgrades. We also bring your ideas to life with a cost-effective production plan.",
    image: amazonImg,
    link: "/amazon-fba",
  },
  {
    title: "Global Dropshipping at Factory Prices",
    subtitle: "Flexible inventory needs",
    description:
      "Source products directly from Chinese manufacturers and ship worldwide. No minimum orders, competitive pricing, and reliable fulfillment for your e-commerce business.",
    image: dropshipImg,
    link: "/dropshipping",
  },
  {
    title: "Uncompromised Quality Control",
    subtitle: "Timely Deliveries. Excellence Guaranteed.",
    description:
      "Our dedicated QC team conducts thorough inspections at every stage — pre-production, in-line, and final — ensuring your products meet international quality standards.",
    image: qcImg,
    link: "/quality-control",
  },
];

const SolutionsSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Solutions for Every Business
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Whether you're an Amazon seller, dropshipper, or retail brand, we have the right sourcing solution for you.
          </p>
        </div>

        <div className="space-y-20">
          {solutions.map((sol, i) => (
            <motion.div
              key={sol.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={`flex flex-col ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-10 items-center`}
            >
              <div className="lg:w-1/2">
                <img
                  src={sol.image}
                  alt={sol.title}
                  className="rounded-xl shadow-card w-full object-cover aspect-[4/3]"
                  loading="lazy"
                  width={800}
                  height={600}
                />
              </div>
              <div className="lg:w-1/2">
                <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                  {sol.title}
                </h3>
                <p className="text-orange font-semibold mb-4">{sol.subtitle}</p>
                <p className="text-muted-foreground leading-relaxed mb-6">{sol.description}</p>
                <Link
                  to={sol.link}
                  className="inline-flex items-center gap-2 text-navy font-semibold hover:text-orange transition-colors"
                >
                  Get started <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
