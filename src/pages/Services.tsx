import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Link } from "react-router-dom";
import { useFadeIn } from "@/hooks/use-fade-in";
import { servicesData } from "@/data/services";
import { Helmet } from "react-helmet-async";

const Services = () => {
  const ref = useFadeIn();

  return (
    <Layout>
      <Helmet>
        <title>Podiatric Services | Infinity Foot & Ankle</title>
        <meta name="description" content="Comprehensive podiatric services including diabetic foot care, wound care, custom orthotics, laser therapy, and surgical treatment in DeSoto, Dallas &amp; Sunnyvale TX." />
      </Helmet>
      <div ref={ref}>
        <PageHeader
          title="Our Services"
          subtitle="Comprehensive podiatric care from conservative treatment to advanced surgical procedures."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Services" },
          ]}
        />

        {/* Services Card Grid */}
        <section className="section-padding">
          <div className="container-luxury">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {servicesData.map((service) => (
                <Link
                  key={service.id}
                  to={`/services/${service.id}`}
                  className="group fade-up card-luxury rounded-lg overflow-hidden border border-border hover:border-primary/30"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  </div>
                  <div className="p-6">
                    <h2 className="font-serif text-xl font-medium text-secondary mb-3">{service.title}</h2>
                    <p className="body-text text-sm mb-4 line-clamp-2">{service.shortDescription}</p>
                    <span className="text-sm font-sans font-semibold text-primary group-hover:text-secondary transition-colors">Learn More →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-secondary">
          <div className="container-luxury text-center fade-up">
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-primary-foreground mb-6">Don't Wait — Get the Care You Deserve</h2>
            <Link to="/request-an-appointment" className="inline-block px-10 py-4 bg-primary text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-primary/90 transition-all duration-300">Request Appointment</Link>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Services;
