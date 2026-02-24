import { Link } from "react-router-dom";
import drPatel from "@/assets/dr-patel.jpg";

const AboutSection = () => {
  return (
    <section className="section-padding">
      <div className="container-luxury">
        {/* Intro Quote - Dauwe Style */}
        <div className="max-w-4xl mx-auto text-center mb-24 md:mb-32 fade-up">
          <blockquote className="font-serif text-xl md:text-2xl lg:text-3xl font-light leading-[1.6] text-secondary italic mb-8">
            "I believe every patient deserves personalized attention and the highest standard
            of podiatric care. My goal is to help you walk through life with confidence and comfort."
          </blockquote>
          <div className="divider-gold mb-6" />
          <p className="text-xs font-sans uppercase tracking-[0.3em] text-muted-foreground">
            Dr. Parul Patel, DPM
          </p>
        </div>

        {/* Doctor Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <div className="fade-up fade-up-delay-1">
            <div className="relative overflow-hidden">
              <img
                src={drPatel}
                alt="Dr. Parul Patel - Board Certified Podiatrist"
                className="w-full max-w-lg mx-auto lg:mx-0 object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="fade-up fade-up-delay-2">
            <p className="heading-sub mb-6">Meet Your Doctor</p>
            <h2 className="heading-section mb-8">
              Dr. Parul<br />Patel, DPM
            </h2>
            <div className="divider-thin mb-8" />
            <p className="body-text mb-6">
              Dr. Parul Patel, D.P.M. is a native North Texan and a graduate of Baylor University
              and Temple University of Podiatric Medicine. Dr. Patel moved back to Dallas to start
              her practice in 2004. With over 17 years of experience, Dr. Patel offers comprehensive
              podiatric care including medical, surgical, diabetic and preventative podiatry at
              Infinity Foot and Ankle.
            </p>
            <p className="body-text mb-10">
              With a continued focus on education, cutting edge techniques and her community,
              Dr. Patel is pleased to be adding aesthetic podiatry to her list of services.
            </p>
            <Link
              to="/dr-parul-patel"
              className="inline-block px-8 py-3.5 border border-secondary text-secondary text-xs font-sans font-medium uppercase tracking-[0.2em] hover:bg-secondary hover:text-secondary-foreground transition-all duration-300"
            >
              Meet Dr. Patel
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
