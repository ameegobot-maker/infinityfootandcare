import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-32 md:py-40 lg:py-48 px-6 md:px-12 lg:px-20 section-cream">
      <div className="container-luxury text-center">
        <div className="max-w-3xl mx-auto fade-up">
          <p className="heading-sub mb-6">
            Take the First Step
          </p>
          <h2 className="heading-section mb-8">
            Schedule Your<br />Consultation Today
          </h2>
          <div className="divider-gold mb-10" />
          <p className="body-text mb-12 max-w-lg mx-auto">
            Don't let foot or ankle pain hold you back. Contact us today to schedule
            your appointment with Dr. Patel.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/request-an-appointment"
              className="px-10 py-4 bg-primary text-primary-foreground text-xs font-sans font-medium uppercase tracking-[0.2em] hover:bg-primary/90 transition-all duration-300"
            >
              Request Appointment
            </Link>
            <a
              href="tel:+19722745708"
              className="px-10 py-4 border border-secondary text-secondary text-xs font-sans font-medium uppercase tracking-[0.2em] hover:bg-secondary hover:text-secondary-foreground transition-all duration-300"
            >
              Call (972) 274-5708
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
