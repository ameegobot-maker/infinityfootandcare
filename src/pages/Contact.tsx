import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { useFadeIn } from "@/hooks/use-fade-in";
import { MapPin, Clock, Mail } from "lucide-react";

const Contact = () => {
  const ref = useFadeIn();

  return (
    <Layout>
      <div ref={ref}>
        <PageHeader
          title="Contact Us"
          subtitle="Schedule your appointment or reach out with any questions. We're here to help you get back on your feet."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Contact" },
          ]}
        />

        {/* Contact Content */}
        <section className="section-padding">
          <div className="container-luxury">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Request Appointment + Contact Info */}
              <div className="fade-up">
                <h2 className="heading-section mb-6">Request an Appointment</h2>
                <p className="body-text mb-8">Click the button below to schedule your appointment online through our patient portal.</p>
                <a
                  href="https://www.infinityfootandankle.com/request-an-appointment/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-10 py-4 bg-primary text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-primary/90 transition-all duration-300 mb-12"
                >
                  Request an Appointment
                </a>

                {/* Email */}
                <div className="flex items-start gap-4 mb-8">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0"><Mail className="w-5 h-5 text-primary" /></div>
                  <div>
                    <h3 className="font-sans font-semibold text-foreground mb-1">Email</h3>
                    <a href="mailto:info@infinityfootandankle.com" className="body-text text-sm text-primary hover:text-secondary transition-colors">info@infinityfootandankle.com</a>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0"><Clock className="w-5 h-5 text-primary" /></div>
                  <div>
                    <h3 className="font-sans font-semibold text-foreground mb-3">Business Hours</h3>
                    <div className="space-y-1.5">
                      {[
                        { day: "Monday", hours: "8:30 AM – 4:30 PM" },
                        { day: "Tuesday", hours: "8:30 AM – 4:30 PM" },
                        { day: "Wednesday", hours: "8:30 AM – 4:30 PM" },
                        { day: "Thursday", hours: "8:30 AM – 4:30 PM" },
                        { day: "Friday", hours: "8:00 AM – 12:00 PM" },
                        { day: "Sat & Sun", hours: "Closed" },
                      ].map((row) => (
                        <div key={row.day} className="flex justify-between gap-8 text-sm font-sans">
                          <span className="text-foreground font-medium">{row.day}</span>
                          <span className="text-muted-foreground">{row.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Locations with Maps side by side */}
              <div className="fade-up">
                <h2 className="heading-section mb-8">Our Locations</h2>
                <div className="space-y-10">
                  {/* DeSoto Office */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5"><MapPin className="w-4 h-4 text-primary" /></div>
                      <div>
                        <h3 className="font-sans font-semibold text-foreground mb-1">DeSoto Office <span className="text-xs text-primary font-medium">(Primary)</span></h3>
                        <p className="body-text text-sm">2611 Bolton Boone Dr<br />DeSoto, TX 75115</p>
                        <a href="tel:+19722745708" className="body-text text-sm text-primary hover:text-secondary transition-colors">(972) 274-5708</a>
                      </div>
                    </div>
                    <div className="rounded-lg overflow-hidden border border-border shadow-sm">
                      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3361.5!2d-96.8571!3d32.5940!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864e9b0e1b0e1b0f%3A0x0!2s2611+Bolton+Boone+Dr%2C+DeSoto%2C+TX+75115!5e0!3m2!1sen!2sus!4v1" width="100%" height="160" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="DeSoto Office location" />
                    </div>
                  </div>

                  {/* Dallas Office */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5"><MapPin className="w-4 h-4 text-primary" /></div>
                      <div>
                        <h3 className="font-sans font-semibold text-foreground mb-1">Dallas Office</h3>
                        <p className="body-text text-sm">3500 Oaklawn Ave #380<br />Dallas, TX 75219</p>
                        <a href="tel:+19722745708" className="body-text text-sm text-primary hover:text-secondary transition-colors">(972) 274-5708</a>
                      </div>
                    </div>
                    <div className="rounded-lg overflow-hidden border border-border shadow-sm">
                      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3354.5!2d-96.8100!3d32.8100!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864e9900000000%3A0x0!2s3500+Oaklawn+Ave+%23380%2C+Dallas%2C+TX+75219!5e0!3m2!1sen!2sus!4v1" width="100%" height="160" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Dallas Office location" />
                    </div>
                  </div>

                  {/* Sunnyvale Office */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5"><MapPin className="w-4 h-4 text-primary" /></div>
                      <div>
                        <h3 className="font-sans font-semibold text-foreground mb-1">Sunnyvale Office</h3>
                        <p className="body-text text-sm">490 US Highway 80 #200<br />Sunnyvale, TX 75182</p>
                        <a href="tel:+19722745708" className="body-text text-sm text-primary hover:text-secondary transition-colors">(972) 274-5708</a>
                      </div>
                    </div>
                    <div className="rounded-lg overflow-hidden border border-border shadow-sm">
                      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3356.0!2d-96.5600!3d32.7800!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864ea0000000000%3A0x0!2s490+US+Highway+80+%23200%2C+Sunnyvale%2C+TX+75182!5e0!3m2!1sen!2sus!4v1" width="100%" height="160" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Sunnyvale Office location" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Contact;
