import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Link } from "react-router-dom";
import { useFadeIn } from "@/hooks/use-fade-in";
import drTakashima from "@/assets/dr-takashima.jpg";

const DrTakashima = () => {
  const ref = useFadeIn();

  return (
    <Layout>
      <div ref={ref}>
        <PageHeader
          title="Dr. Shiori Takashima"
          subtitle="DPM, Podiatric Physician"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Physicians" },
            { label: "Dr. Shiori Takashima" },
          ]}
        />

        {/* Bio */}
        <section className="section-padding">
          <div className="container-luxury max-w-5xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
              <div className="fade-up">
                <img
                  src={drTakashima}
                  alt="Dr. Shiori Takashima - Podiatric Physician"
                  className="w-full max-w-lg mx-auto lg:mx-0 object-cover"
                />
              </div>
              <div className="fade-up">
                <p className="heading-sub mb-4">Meet Your Doctor</p>
                <h2 className="font-serif text-3xl md:text-4xl font-light text-secondary mb-2">Dr. Shiori Takashima, DPM</h2>
                <p className="text-sm font-sans font-medium text-primary mb-8">Podiatric Physician</p>

                <p className="body-text mb-6">
                  Dr. Takashima completed her undergraduate studies at the University of Texas at El Paso, Magna Cum
                  Laude, with a degree in biomedical science before earning her degree in Podiatric
                  medicine at Des Moines University on an academic scholarship.
                </p>
                <p className="body-text mb-6">
                  She went on to complete her surgical residency training at Ascension St. Joseph Hospital in Chicago, where
                  she held leadership roles as academic and student coordinator during her time.
                </p>
                <p className="body-text mb-6">
                  Her in-depth training and experience has provided her an extensive set of surgical skills,
                  specializing in tendon repair, infection, bunion correction, fracture treatment, and sports
                  medicine.
                </p>
                <p className="body-text mb-8">
                  Dr. Takashima's approach to medicine is marked by empathy and patient-centric care. She is
                  dedicated to ensuring that patients fully comprehend their injuries and treatment plans, with
                  a focus on helping patients improve their overall health and empowering them to lead a healthy
                  lifestyle.
                </p>

                {/* About Box */}
                <div className="border border-border rounded-lg p-6 mb-8">
                  <h3 className="font-serif text-lg font-medium text-secondary mb-4">About Dr. Takashima</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-sm font-sans text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-sm bg-primary shrink-0" />
                      University of Texas at El Paso — Magna Cum Laude
                    </li>
                    <li className="flex items-center gap-2 text-sm font-sans text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-sm bg-primary shrink-0" />
                      Des Moines University — Academic Scholarship
                    </li>
                    <li className="flex items-center gap-2 text-sm font-sans text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-sm bg-primary shrink-0" />
                      Ascension St. Joseph Hospital — Surgical Residency
                    </li>
                    <li className="flex items-center gap-2 text-sm font-sans text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-sm bg-primary shrink-0" />
                      Languages: English, Japanese, studying Spanish
                    </li>
                  </ul>
                </div>

                <Link
                  to="/request-an-appointment"
                  className="inline-block px-8 py-3.5 bg-primary text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-primary/90 transition-all duration-300"
                >
                  Schedule with Dr. Takashima
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default DrTakashima;
