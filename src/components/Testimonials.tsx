const testimonials = [
  { name: "Justin P", role: "E-commerce Founder", text: "Professional sourcing agents who helped us reduce cost by 30% and improve delivery speed." },
  { name: "Sophia L", role: "Product Manager", text: "Reliable communication and thorough inspections made our product launch stress-free." },
  { name: "Amit K", role: "Brand Owner", text: "Perfect for startups: expert support from sourcing to freight, all in one platform." },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900" style={{ fontFamily: "Poppins, sans-serif" }}>
            Testimonials
          </h2>
          <p className="text-blue-700 mt-2">Real feedback from clients who already source through YiwuSourcingAgent.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <div key={item.name} className="rounded-2xl bg-white border border-gray-200 p-6 shadow-sm hover:shadow-lg transition-shadow">
              <p className="text-blue-700 mb-4">“{item.text}”</p>
              <p className="font-semibold text-blue-900">{item.name}</p>
              <p className="text-blue-600 text-sm">{item.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
