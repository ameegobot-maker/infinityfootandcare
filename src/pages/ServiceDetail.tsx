import { useParams, Link, Navigate } from "react-router-dom";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { servicesData, getServiceById, getRelatedServices } from "@/data/services";
import { CheckCircle, Phone, ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { useEffect } from "react";

const ServiceDetail = () => {
  const { serviceId } = useParams<{ serviceId: string }>();

  const service = serviceId ? getServiceById(serviceId) : undefined;

  // Scroll to top on service change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceId]);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const related = getRelatedServices(service.relatedServices);

  return (
    <Layout>
      <Helmet>
        <title>{service.title} | Infinity Foot & Ankle</title>
        <meta
          name="description"
          content={`${service.shortDescription} Board-certified podiatrists in DeSoto, Dallas & Sunnyvale TX.`}
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalProcedure",
            name: service.title,
            description: service.overview,
            howPerformed: service.whatWeProvide.join(". "),
            url: `https://infinityfootcare.lovable.app/services/${service.id}`,
          })}
        </script>
      </Helmet>

      <div>
        <PageHeader
          title={service.title}
          subtitle={service.shortDescription}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: service.title },
          ]}
        />

        {/* Main Content */}
        <section className="section-padding">
          <div className="container-luxury">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
              {/* Left Content */}
              <div className="lg:col-span-2 space-y-12">
                {/* Image */}
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full rounded-lg shadow-lg"
                />

                {/* Overview */}
                <div>
                  <h2 className="heading-section text-2xl md:text-3xl mb-6">Overview</h2>
                  <div className="divider-thin mb-6" />
                  <p className="body-text">{service.overview}</p>
                </div>

                {/* What We Provide */}
                <div>
                  <h2 className="heading-section text-2xl md:text-3xl mb-6">What We Provide</h2>
                  <div className="divider-thin mb-6" />
                  <ul className="space-y-4">
                    {service.whatWeProvide.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                        <span className="body-text">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Benefits */}
                <div className="bg-muted rounded-lg p-8">
                  <h3 className="font-serif text-xl font-medium text-secondary mb-6">Benefits</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.benefits.map((benefit) => (
                      <div key={benefit} className="flex items-start gap-2">
                        <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                        <span className="body-text text-sm">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Schedule CTA */}
                <Link
                  to="/contact"
                  className="inline-block px-8 py-3.5 bg-primary text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-secondary transition-colors duration-300"
                >
                  Schedule a Consultation
                </Link>
              </div>

              {/* Right Sidebar */}
              <aside className="space-y-8">
                {/* Services Navigation */}
                <div className="border border-border rounded-lg overflow-hidden">
                  <h3 className="font-serif text-lg font-medium text-secondary p-5 border-b border-border">
                    Our Services
                  </h3>
                  <nav className="flex flex-col">
                    {servicesData.map((s) => (
                      <Link
                        key={s.id}
                        to={`/services/${s.id}`}
                        className={`px-5 py-3 text-sm font-sans border-b border-border last:border-b-0 transition-colors duration-200 ${
                          s.id === service.id
                            ? "bg-primary text-primary-foreground font-medium"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        {s.title}
                      </Link>
                    ))}
                  </nav>
                </div>

                {/* Appointment CTA */}
                <div className="bg-secondary rounded-lg p-6 text-center">
                  <h3 className="font-serif text-lg font-medium text-primary-foreground mb-3">
                    Need an Appointment?
                  </h3>
                  <p className="text-xs text-primary-foreground/70 font-sans mb-5 leading-relaxed">
                    Contact us to schedule your visit at any of our three convenient locations.
                  </p>
                  <a
                    href="tel:9722745708"
                    className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-primary text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-primary/90 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Call (972) 274-5708
                  </a>
                </div>

                {/* Related Services */}
                {related.length > 0 && (
                  <div className="border border-border rounded-lg p-5">
                    <h3 className="font-serif text-lg font-medium text-secondary mb-4">
                      Related Services
                    </h3>
                    <ul className="space-y-3">
                      {related.map((r) => (
                        <li key={r.id}>
                          <Link
                            to={`/services/${r.id}`}
                            className="flex items-center gap-2 text-sm font-sans text-primary hover:text-secondary transition-colors"
                          >
                            <ArrowRight className="w-3.5 h-3.5" />
                            {r.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="section-padding bg-secondary">
          <div className="container-luxury text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-primary-foreground mb-6">
              Don't Wait — Get the Care You Deserve
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:9722745708"
                className="inline-flex items-center gap-2 px-8 py-3.5 border border-primary-foreground/30 text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-primary-foreground/10 transition-all duration-300"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <Link
                to="/contact"
                className="inline-block px-10 py-4 bg-primary text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-primary/90 transition-all duration-300"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default ServiceDetail;
