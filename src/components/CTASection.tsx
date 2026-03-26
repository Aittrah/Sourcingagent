import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="bg-gradient-hero py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
          Ready to Start Sourcing?
        </h2>
        <p className="text-primary-foreground/70 text-lg max-w-xl mx-auto mb-8">
          Tell us what you need and our expert team will get back to you within 24 hours with a free sourcing plan.
        </p>
        <Link to="/submit-ticket">
          <Button variant="accent" size="lg" className="rounded-full text-base px-10 gap-2">
            Submit Your Inquiry <ArrowRight className="h-5 w-5" />
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default CTASection;
