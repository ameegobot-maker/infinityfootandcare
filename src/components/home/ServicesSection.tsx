import { Link } from "react-router-dom";
import { servicesData } from "@/data/services";

const homepageServices = servicesData.filter((s) =>
  ["diabetic-foot-care", "wound-care", "laser-treatment", "orthotics", "surgical-treatment", "conservative-treatment"].includes(s.id)
);

const ServicesSection = () => {
  return (
    <section className="section-padding section-cream">
      <div className="container-luxury">
        {/* Header */}
        <div className="text-center mb-20 md:mb-24 fade-up">
          <p className="heading-sub mb-6">Our Expertise</p>
          <h2 className="heading-section mb-8">
            Comprehensive Foot<br className="hidden md:block" /> & Ankle Services
          </h2>
          <div className="divider-gold" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {homepageServices.map((service) => (
            <Link
              key={service.id}
              to={`/services/${service.id}`}
              className="group relative overflow-hidden fade-up"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-secondary/20 to-transparent transition-opacity duration-500" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="font-serif text-2xl font-light text-primary-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-xs font-sans text-primary-foreground/60 leading-relaxed max-w-xs opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  {service.shortDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 md:mt-20 fade-up fade-up-delay-2">
          <Link
            to="/services"
            className="inline-block px-10 py-4 border border-secondary text-secondary text-xs font-sans font-medium uppercase tracking-[0.2em] hover:bg-secondary hover:text-secondary-foreground transition-all duration-300"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
