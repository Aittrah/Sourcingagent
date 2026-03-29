const clientLogos = ["Client A", "Client B", "Client C", "Client D", "Client E"];

const TrustedClients = () => {
  return (
    <section id="trusted/clients" className="py-16 bg-background">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 text-center">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mb-4">
          Trusted by Global Importers
        </h2>
        <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">Industry leaders rely on us for reliable sourcing and logistics from Yiwu.</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 items-center">
          {clientLogos.map((name) => (
            <div key={name} className="h-16 bg-card rounded-xl shadow-sm border border-border flex items-center justify-center text-sm font-semibold text-foreground">
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedClients;
