import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Link } from "react-router-dom";
import { useFadeIn } from "@/hooks/use-fade-in";
import { Shield } from "lucide-react";

const primaryInsurance = [
  { name: "Aetna", url: "http://www.aetna.com" },
  { name: "Beechstreet", url: "http://www.beechstreet.com" },
  { name: "Blue Cross / Blue Shield (All plans)", url: "http://www.bcbs.com" },
  { name: "Care Improvement Plus", url: "http://www.careimprovementplus.com" },
  { name: "Cigna / Great West", url: "http://www.cigna.com" },
  { name: "Department of Labor", url: "https://dol.gov" },
  { name: "First Health", url: "http://www.firsthealth.com" },
  { name: "Fiserv Health (Plano ISD)", url: "http://www.aetna.com" },
  { name: "Galaxy PPO", url: "http://www.galaxyhealth.net" },
  { name: "GEHA (Federal Employees)", url: "https://www.geha.com" },
  { name: "Health Smart Preferred Care", url: "http://www.healthsmart.net" },
  { name: "Healthmarket", url: "http://www.healthmarket.com" },
  { name: "Mailhandlers Benefit Plan", url: "http://www.mhbp.com" },
  { name: "Medicare", url: "https://www.medicare.gov" },
  { name: "MultiPlan", url: "http://www.multiplan.com" },
  { name: "Pacificare", url: "http://www.pacificare.com" },
  { name: "PHCS", url: "http://www.assurant.com" },
  { name: "Principal", url: "http://www.principal.com" },
  { name: "Railroad Medicare", url: "http://www.palmettogba.com" },
  { name: "Rural Carrier Benefit Plan", url: "http://www.nrlca.org" },
  { name: "Secure Horizons", url: "https://www.uhcprovider.com" },
  { name: "Texas True Choice", url: "http://www.texastruechoice.com" },
  { name: "Today's Options (Pyramid Life)", url: "http://www.todaysoptions.com" },
  { name: "Tricare (as secondary only)", url: "http://www.mytricare.com" },
  { name: "Unicare", url: "http://www.unicare.com" },
  { name: "United Healthcare", url: "http://www.uhc.com" },
];

const Insurance = () => {
  const ref = useFadeIn();

  return (
    <Layout>
      <div ref={ref}>
        <PageHeader
          title="Insurance We Accept"
          subtitle="We accept most major insurance plans. If you don't see your provider listed, please contact our office to verify coverage."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Insurance" },
          ]}
        />

        {/* UHC Notice */}
        <section className="py-8">
          <div className="container-luxury">
            <div className="fade-up max-w-3xl mx-auto">
              <div className="border border-primary/20 rounded-lg px-8 py-5 text-center">
                <p className="text-sm font-sans text-muted-foreground">
                  <strong className="font-semibold text-primary">Important Notice:</strong> We are still in-network with United Healthcare. If you received a letter stating otherwise, it was an error.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Primary Insurance */}
        <section className="section-padding">
          <div className="container-luxury">
            <div className="max-w-5xl mx-auto">
              <div className="mb-12 fade-up">
                <h2 className="heading-section mb-4">Primary Insurance Companies</h2>
                <p className="body-text text-sm">Click on a provider to visit their website. This list may not represent all insurance we accept.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 fade-up">
                {primaryInsurance.map((ins) => (
                  <a key={ins.name} href={ins.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-5 py-4 rounded-lg border border-border hover:border-primary/30 hover:shadow-sm transition-all duration-300 group">
                    <Shield className="w-4 h-4 text-primary/60 group-hover:text-primary shrink-0 transition-colors" strokeWidth={1.5} />
                    <span className="text-sm font-sans text-foreground group-hover:text-primary transition-colors">{ins.name}</span>
                  </a>
                ))}
              </div>
              <div className="mt-8 p-6 bg-muted/30 rounded-lg border border-border fade-up">
                <p className="body-text text-sm italic">If you don't see your insurance company listed, check for the <strong>MultiPlan</strong>, <strong>PHCS</strong>, or <strong>Beechstreet</strong> logos on the front or back of your card. If you find any of these logos, you're covered!</p>
              </div>
              <div className="mt-16 space-y-10 fade-up">
                <div>
                  <h3 className="font-serif text-xl font-medium text-secondary mb-3">Secondary Insurance</h3>
                  <p className="body-text text-sm">We accept most secondary insurance. We accept all insurance secondary to Medicare.</p>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium text-secondary mb-3">Medicare Advantage Plans</h3>
                  <p className="body-text text-sm">We see patients who have insurance designed to replace Medicare as their primary insurance provider, usually known as "Medicare Advantage" plans. Since we are a Medicare provider, we are considered a network provider for most of these plans. If you have any concerns about your coverage, please contact the Member Services number on the back of your insurance card.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-secondary">
          <div className="container-luxury text-center fade-up">
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-primary-foreground mb-6">Questions About Your Coverage?</h2>
            <p className="text-lg font-sans font-light text-primary-foreground/70 mb-10 max-w-lg mx-auto">Our staff is happy to help verify your insurance benefits before your appointment.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="tel:+19722745708" className="inline-block px-10 py-4 bg-primary text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-primary/90 transition-all duration-300">Call (972) 274-5708</a>
              <Link to="/contact" className="inline-block px-10 py-4 border border-primary-foreground/30 text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-primary-foreground/10 transition-all duration-300">Contact Us</Link>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Insurance;
