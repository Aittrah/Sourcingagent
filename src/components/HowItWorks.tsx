import { CheckCircle2, Clock, ClipboardList, Package } from "lucide-react";

const steps = [
  { icon: ClipboardList, title: "1. Tell Us Your Product", detail: "Share specs, quantity, target price and delivery time." },
  { icon: CheckCircle2, title: "2. Supplier Match", detail: "We source multiple verified factories and send samples." },
  { icon: Package, title: "3. Production & QC", detail: "Track production progress, inspections, and compliance." },
  { icon: Clock, title: "4. Shipping & Delivery", detail: "Fast logistics with real-time tracking and order updates." },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900" style={{ fontFamily: "Poppins, sans-serif" }}>
            How It Works
          </h2>
          <p className="text-blue-700 mt-2 max-w-2xl mx-auto">A simple process to start sourcing from Yiwu with confidence.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="flex gap-4 items-start bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="h-12 w-12 flex items-center justify-center rounded-full bg-blue-900 text-white">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-blue-900">{step.title}</h3>
                  <p className="text-blue-600">{step.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
