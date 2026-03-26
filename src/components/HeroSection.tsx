import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBg} alt="China Sourcing" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-primary/80" />
      </div>
      <div className="container mx-auto px-4 relative z-10 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight mb-6">
            Seamlessly Bridging Your Business to{" "}
            <span className="text-orange">China's Best</span>
          </h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl mb-8 leading-relaxed">
            Finding a reliable supplier and ensuring smooth production can be challenging.
            We take care of the entire process, from sourcing suppliers to delivering your products.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/submit-ticket">
              <Button variant="accent" size="lg" className="rounded-full text-base px-8">
                Discover Manufacturers
              </Button>
            </Link>
            <Link to="/sourcing-purchasing">
              <Button variant="heroOutline" size="lg" className="rounded-full text-base px-8">
                Streamline Supply Chain
              </Button>
            </Link>
          </div>
          <p className="text-primary-foreground/60 text-sm mt-4">
            No experience needed, our expert agents will handle it all for you.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
