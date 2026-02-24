const insuranceProviders = [
  "United Healthcare",
  "Aetna",
  "Blue Cross Blue Shield",
  "Cigna",
  "Medicare",
  "Medicaid",
  "Humana",
  "TriCare",
];

const InsuranceSection = () => {
  return (
    <section className="section-padding">
      <div className="container-luxury">
        <div className="text-center mb-16 fade-up">
          <p className="heading-sub mb-6">Insurance</p>
          <h2 className="heading-section mb-8">Insurance We Accept</h2>
          <div className="divider-gold mb-8" />
          <p className="body-text max-w-xl mx-auto">
            We accept most major insurance plans. Contact our office to verify your specific coverage.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 fade-up fade-up-delay-1">
          {insuranceProviders.map((provider) => (
            <div
              key={provider}
              className="px-8 py-4 border border-border text-sm font-sans font-light text-muted-foreground hover:border-primary/30 hover:text-foreground transition-all duration-300"
            >
              {provider}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center fade-up fade-up-delay-2">
          <div className="inline-block border border-primary/20 px-8 py-4">
            <p className="text-sm font-sans font-light text-muted-foreground">
              <strong className="font-medium text-primary">Notice:</strong> We are still in-network with United Healthcare.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InsuranceSection;
