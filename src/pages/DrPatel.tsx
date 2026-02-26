import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Link } from "react-router-dom";
import { useFadeIn } from "@/hooks/use-fade-in";
import drPatel from "@/assets/dr-patel.jpg";
import apmaLogo from "@/assets/apma-logo.png";
import acfasLogo from "@/assets/acfas-logo.jpeg";
import txpmaLogo from "@/assets/txpma-logo.png";

const DrPatel = () => {
  const ref = useFadeIn();

  return (
    <Layout>
      <div ref={ref}>
        <PageHeader
          title="Dr. Parul Patel"
          subtitle="DPM, Board-Certified Podiatric Physician & Surgeon"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Physicians" },
            { label: "Dr. Parul Patel" },
          ]}
        />

        {/* Bio */}
        <section className="section-padding">
          <div className="container-luxury">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="fade-up">
                <img
                  src={drPatel}
                  alt="Dr. Parul Patel, DPM - Board Certified Podiatrist"
                  className="w-full max-w-md mx-auto lg:mx-0 object-cover"
                />
              </div>
              <div className="fade-up">
                <p className="heading-sub mb-4">Meet Your Doctor</p>
                <h2 className="heading-section mb-8">Dr. Parul Patel, DPM</h2>
                <div className="divider-thin mb-8 mx-0" />

                <p className="body-text mb-6">
                  Dr. Parul Patel, D.P.M. is a native North Texan and a graduate of Baylor University
                  and Temple University of Podiatric Medicine. Dr. Patel moved back to Dallas to start
                  her practice in 2004. With over 17 years of experience, Dr. Patel offers comprehensive
                  podiatric care including medical, surgical, diabetic and preventative podiatry at
                  Infinity Foot and Ankle.
                </p>
                <p className="body-text mb-6">
                  With a continued focus on education, cutting edge techniques and her community,
                  Dr. Patel is pleased to be adding aesthetic podiatry to her list of services.
                </p>
                <p className="body-text mb-8">
                  On a personal note, Dr. Patel enjoys reading, traveling, and spending time with
                  her family and two dogs. If you are lucky, a visit to the office may allow you
                  to meet one of her fur babies!
                </p>

                {/* Professional Memberships */}
                <div className="border border-border rounded-lg p-6 mb-8">
                  <h3 className="font-serif text-lg font-medium text-secondary mb-4">Professional Memberships</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-sm font-sans text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      American Podiatric Medical Association (APMA)
                    </li>
                    <li className="flex items-center gap-2 text-sm font-sans text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      American College of Foot and Ankle Surgeons (ACFAS)
                    </li>
                    <li className="flex items-center gap-2 text-sm font-sans text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      Texas Podiatric Medical Association (TXPMA)
                    </li>
                  </ul>
                </div>

                <Link
                  to="/request-an-appointment"
                  className="inline-block px-8 py-3.5 bg-primary text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-primary/90 transition-all duration-300"
                >
                  Schedule with Dr. Patel
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Professional Associations Logos */}
        <section className="py-16 px-6">
          <div className="container-luxury text-center fade-up">
            <h3 className="font-serif text-xl font-medium text-secondary mb-8">Professional Associations</h3>
            <div className="flex items-center justify-center gap-12 flex-wrap">
              <img src={apmaLogo} alt="APMA - American Podiatric Medical Association" className="h-14 w-auto opacity-70" />
              <img src={acfasLogo} alt="ACFAS - American College of Foot and Ankle Surgeons" className="h-16 w-auto opacity-70" />
              <img src={txpmaLogo} alt="TXPMA - Texas Podiatric Medical Association" className="h-12 w-auto opacity-70" />
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default DrPatel;
