import { Star } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    text: "Great service from Dr Patel and her staff helped solve the ankle pain. Very professional and caring environment.",
    author: "V.P.",
  },
  {
    text: "Dr Patel and her staff are great. They are very quick and always on point. Love the atmosphere and comfort from the doctors. If you need an excellent podiatrist this is the place to visit.",
    author: "S.B.",
  },
  {
    text: "Dr. Patel had me make adjustments to a few things along with medication and my foot pain went from a 10 to 2. After one visit, will continue under her care because for the first time in a long time my feet feel better.",
    author: "Q.A.",
  },
];

const TestimonialsSection = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="section-padding bg-secondary">
      <div className="container-luxury">
        <div className="text-center mb-16 fade-up">
          <p className="text-xs font-sans uppercase tracking-[0.3em] text-primary-foreground/50 mb-6">
            Patient Reviews
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light leading-[1.05] text-primary-foreground mb-6">
            5.0 Stars from Our Patients
          </h2>
          <div className="w-12 h-[1px] mx-auto bg-gold-accent" />
        </div>

        <div className="max-w-4xl mx-auto fade-up fade-up-delay-1">
          <div className="text-center">
            {/* Stars */}
            <div className="flex justify-center gap-1.5 mb-10">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-gold-accent text-gold-accent" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="font-serif text-xl md:text-2xl lg:text-3xl font-light leading-[1.5] text-primary-foreground/90 mb-10 italic">
              "{testimonials[active].text}"
            </blockquote>

            {/* Author */}
            <p className="text-xs font-sans font-medium text-primary-foreground/50 uppercase tracking-[0.3em]">
              — {testimonials[active].author} | Actual Patient
            </p>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-3 mt-12">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-2 h-2 rounded-full transition-all duration-500 ${
                  i === active ? "bg-primary-foreground scale-125" : "bg-primary-foreground/30 hover:bg-primary-foreground/50"
                }`}
                aria-label={`View testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
