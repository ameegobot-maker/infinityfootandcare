import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Link } from "react-router-dom";
import { useFadeIn } from "@/hooks/use-fade-in";
import { Phone, MapPin, Clock, Navigation as NavIcon } from "lucide-react";

interface LocationPageProps {
  name: string;
  isPrimary?: boolean;
  address: string;
  city: string;
  phone: string;
  phoneRaw: string;
  mapEmbedUrl: string;
  googleMapsUrl: string;
  hours: { day: string; hours: string }[];
  description: string;
}

const LocationPage = ({
  name,
  isPrimary,
  address,
  city,
  phone,
  phoneRaw,
  mapEmbedUrl,
  googleMapsUrl,
  hours,
  description,
}: LocationPageProps) => {
  const ref = useFadeIn();

  return (
    <Layout>
      <div ref={ref}>
        <PageHeader
          title={`${name} Office${isPrimary ? " (Primary)" : ""}`}
          subtitle={description}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Locations" },
            { label: `${name} Office` },
          ]}
        />

        {/* Content */}
        <section className="section-padding">
          <div className="container-luxury">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
              {/* Info */}
              <div className="fade-up">
                <h2 className="heading-section mb-8">Location Details</h2>
                <div className="space-y-6 mb-10">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-sans font-semibold text-foreground mb-1">Address</h3>
                      <p className="body-text text-sm">{address}</p>
                      <p className="body-text text-sm">{city}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-sans font-semibold text-foreground mb-1">Phone</h3>
                      <a href={`tel:${phoneRaw}`} className="body-text text-sm text-primary hover:text-secondary transition-colors">
                        {phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-sans font-semibold text-foreground mb-3">Business Hours</h3>
                      <div className="space-y-1.5">
                        {hours.map((row) => (
                          <div key={row.day} className="flex justify-between gap-8 text-sm font-sans">
                            <span className="text-foreground font-medium">{row.day}</span>
                            <span className="text-muted-foreground">{row.hours}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-primary/90 transition-all duration-300"
                  >
                    <NavIcon className="w-4 h-4" />
                    Get Directions
                  </a>
                  <Link
                    to="/request-an-appointment"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-primary text-primary text-sm font-sans font-semibold rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  >
                    Schedule Appointment
                  </Link>
                </div>
              </div>

              {/* Map */}
              <div className="fade-up">
                <div className="rounded-lg overflow-hidden border border-border shadow-sm">
                  <iframe
                    src={mapEmbedUrl}
                    width="100%"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`${name} Office location`}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Other Locations */}
        <section className="section-padding bg-muted/30">
          <div className="container-luxury text-center fade-up">
            <h2 className="heading-section mb-10">Our Other Locations</h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {name !== "DeSoto" && (
                <Link to="/locations/desoto" className="px-6 py-3 border border-border rounded-full text-sm font-sans hover:border-primary/30 transition-all">DeSoto Office</Link>
              )}
              {name !== "Dallas" && (
                <Link to="/locations/dallas" className="px-6 py-3 border border-border rounded-full text-sm font-sans hover:border-primary/30 transition-all">Dallas Office</Link>
              )}
              {name !== "Sunnyvale" && (
                <Link to="/locations/sunnyvale" className="px-6 py-3 border border-border rounded-full text-sm font-sans hover:border-primary/30 transition-all">Sunnyvale Office</Link>
              )}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default LocationPage;
