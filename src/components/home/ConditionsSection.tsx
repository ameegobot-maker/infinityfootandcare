import { Link } from "react-router-dom";

const conditions = [
  { name: "Bunions", href: "/conditions/bunions" },
  { name: "Hammertoes", href: "/conditions/hammertoes" },
  { name: "Heel Pain", href: "/conditions/plantar-fasciitis" },
  { name: "Nail Fungus", href: "/conditions/nail-fungus" },
  { name: "Diabetic Feet", href: "/conditions/charcot-foot" },
  { name: "Ankle Sprains", href: "/conditions/ankle-sprains" },
  { name: "Athlete's Foot", href: "/conditions/athletes-foot" },
  { name: "Flat Feet", href: "/conditions/flat-feet" },
  { name: "Gout", href: "/conditions/gout" },
  { name: "Ingrown Toenails", href: "/conditions/ingrown-toenails" },
  { name: "Plantar Fasciitis", href: "/conditions/plantar-fasciitis" },
  { name: "Neuropathy", href: "/conditions/peripheral-neuropathy" },
];

const ConditionsSection = () => {
  return (
    <section className="section-padding">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left - Header */}
          <div className="fade-up">
            <p className="heading-sub mb-6">Conditions We Treat</p>
            <h2 className="heading-section mb-8">
              Expert Care<br />for Every Step
            </h2>
            <div className="divider-thin mb-8" />
            <p className="body-text mb-10 max-w-md">
              Our doctors are trained to treat common foot ailments from fungal infections 
              and toenail issues to complex conditions such as flatfeet, sports injuries, and fractures.
            </p>
            <Link
              to="/conditions"
              className="inline-block px-8 py-3.5 border border-secondary text-secondary text-xs font-sans font-medium uppercase tracking-[0.2em] hover:bg-secondary hover:text-secondary-foreground transition-all duration-300"
            >
              View All Conditions
            </Link>
          </div>

          {/* Right - Grid */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-4 fade-up fade-up-delay-1">
            {conditions.map((condition) => (
              <Link
                key={condition.name}
                to={condition.href}
                className="group py-4 border-b border-border flex items-center justify-between"
              >
                <span className="text-sm font-sans font-light text-foreground group-hover:text-primary transition-colors duration-300">
                  {condition.name}
                </span>
                <svg className="w-4 h-4 text-muted-foreground/30 group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConditionsSection;
