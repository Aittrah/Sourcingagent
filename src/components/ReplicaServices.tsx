import { Truck, Box, ShieldCheck, Globe, BarChart2, Sparkles } from "lucide-react";

const services = [
  { icon: Truck, title: "Global Sourcing", desc: "Find and vet reliable factories with volume pricing." },
  { icon: Box, title: "Product Development", desc: "Prototype, tooling, and manufacture scaling from concept." },
  { icon: ShieldCheck, title: "Quality Control", desc: "Inspections at pre-production, in-line, and final stage." },
  { icon: Globe, title: "Logistics", desc: "Door-to-door shipping solutions across all global lanes." },
  { icon: BarChart2, title: "Cost Optimization", desc: "Negotiation and price benchmarking for maximum margin." },
  { icon: Sparkles, title: "Private Label", desc: "Custom branding, packaging and compliance support." },
];

const ReplicaServices = () => {
  return (
    <section id="services" className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-6">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900" style={{ fontFamily: "Poppins, sans-serif" }}>
            Tailored China Sourcing Solutions for Every Business
          </h2>
          <p className="text-orange-500 font-semibold mt-2">What you get on yiwusourcingagent.com</p>
          <p className="text-blue-700 max-w-2xl mx-auto">End-to-end sourcing and support designed for global e-commerce and retail brands.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.title} className="rounded-2xl bg-white shadow-md border border-gray-200 p-6 hover:shadow-2xl transition-shadow">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-orange-100 text-orange-600 mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-blue-900 mb-2">{service.title}</h3>
                <p className="text-blue-700">{service.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ReplicaServices;
