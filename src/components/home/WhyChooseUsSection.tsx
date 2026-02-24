import { Shield, Award, Heart, Clock, Stethoscope, Users } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Board Certified",
    description: "Dr. Patel is a board-certified podiatrist with extensive training and credentials.",
  },
  {
    icon: Stethoscope,
    title: "Advanced Technology",
    description: "Class IV laser therapy, stem cell treatments, and modern surgical techniques.",
  },
  {
    icon: Heart,
    title: "Compassionate Care",
    description: "Personalized treatment plans built on a patient-first philosophy.",
  },
  {
    icon: Clock,
    title: "Same-Day Appointments",
    description: "Flexible scheduling with minimal wait times for your convenience.",
  },
  {
    icon: Shield,
    title: "Insurance Friendly",
    description: "We accept most major insurance plans including Medicare and UHC.",
  },
  {
    icon: Users,
    title: "Family Practice",
    description: "Caring for patients of all ages from children to seniors.",
  },
];

const WhyChooseUsSection = () => {
  return (
    <section className="section-padding section-alt">
      <div className="container-luxury">
        <div className="text-center mb-20 md:mb-24 fade-up">
          <p className="heading-sub mb-6">Why Infinity</p>
          <h2 className="heading-section mb-8">Why Choose Us</h2>
          <div className="divider-gold" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 fade-up fade-up-delay-1">
          {reasons.map((reason) => (
            <div key={reason.title} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 mb-6">
                <reason.icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl font-light text-secondary mb-4">
                {reason.title}
              </h3>
              <p className="body-text text-sm max-w-xs mx-auto">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
