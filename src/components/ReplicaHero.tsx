import { Button } from "@/components/ui/button";

const ReplicaHero = () => {
  return (
    <section id="hero" className="bg-gradient-to-r from-blue-950 via-blue-900 to-blue-900 text-white">
      <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center gap-10 py-20 px-4 md:px-6 lg:px-8">
        <div className="w-full lg:w-6/12">
          <p className="uppercase tracking-widest text-orange-300 font-semibold mb-3">Your Trusted Yiwu Sourcing Partner</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
            Stop Guessing, Start Sourcing Now
          </h1>
          <p className="text-blue-100 text-lg md:text-xl mb-8 max-w-xl">
            Tailored China sourcing solutions from product ideation to delivery. Connect with verified factories, quality control and end-to-end support today.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="https://yiwusourcingagent.com" target="_blank" rel="noreferrer">
              <Button className="rounded-full bg-orange-500 border-orange-500 hover:bg-orange-600" size="lg">
                Visit yiwusourcingagent
              </Button>
            </a>
            <Button className="rounded-full border border-white/40 text-white hover:bg-white/10" variant="secondary" size="lg">
              Get Free Quote
            </Button>
          </div>
        </div>
        <div className="w-full lg:w-6/12">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/20" style={{ minHeight: "340px" }}>
            <div className="absolute inset-0 bg-blue-800/90 flex items-center justify-center text-white text-xl font-semibold">
              Hero image placeholder
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReplicaHero;
