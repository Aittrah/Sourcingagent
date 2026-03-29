const benefits = [
  "Direct Yiwu Factory Network with verified suppliers",
  "End-to-end project management and personalized sourcing agent",
  "Real-time production and inspection updates",
  "Custom packaging, private label, and product compliance support",
  "Secure payment handling and transparent pricing"
];

const WhyChooseUs = () => {
  return (
    <section id="why-choose-us" className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-10">
        <div className="lg:w-1/2">
          <div className="h-80 rounded-3xl bg-blue-900/10 border border-blue-100 shadow-lg flex items-center justify-center text-blue-900 font-semibold">
            Image placeholder
          </div>
        </div>
        <div className="lg:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
            Why Choose YiwuSourcingAgent
          </h2>
          <p className="text-blue-700 mb-6">We bring local Yiwu sourcing expertise to importers worldwide with a focus on speed, quality, and transparency.</p>
          <ul className="space-y-3">
            {benefits.map((item) => (
              <li key={item} className="flex items-start gap-3 text-blue-700">
                <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-900 text-white text-xs">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
