import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Link } from "react-router-dom";
import { useFadeIn } from "@/hooks/use-fade-in";
import vaporox from "@/assets/vaporox.png";

const pricingData = [
  {
    category: "Office Visits",
    items: [
      { service: "New Patient / New Condition", price: "$200" },
      { service: "Established Patient / Follow-Up", price: "$100" },
    ],
  },
  {
    category: "Diagnostics & Procedures",
    items: [
      { service: "X-rays (per side)", price: "$50" },
      { service: "Injections (each)", price: "$125" },
      { service: "Sudo/ABI (each)", price: "$100" },
    ],
  },
  {
    category: "Minor Procedures",
    items: [
      { service: "Surgical Removal of Ingrown Nail", price: "$450", note: "Includes 2-week follow-up" },
    ],
  },
  {
    category: "Orthotics",
    items: [
      { service: "Custom Orthotics", price: "$450" },
      { service: "Over-the-Counter Orthotics", price: "$50" },
    ],
  },
  {
    category: "Nail & Skin Care",
    items: [
      { service: "Nail Care", price: "$75" },
      { service: "Callus Treatment (2)", price: "$50" },
      { service: "Each Additional Callus", price: "$20" },
    ],
  },
];

const laserData = [
  {
    category: "Toenail Fungus",
    note: "Minimum three treatments for optimal outcomes",
    items: [
      { service: "3 Treatments", price: "$400" },
      { service: "6 Treatments with Tolcelyn", price: "$500" },
    ],
  },
  {
    category: "Pain / Inflammation (One Extremity)",
    note: "Six treatments recommended, twice weekly",
    items: [
      { service: "6 Treatments", price: "$400" },
      { service: "12 Treatments", price: "$750" },
    ],
  },
  {
    category: "Heel Pain",
    items: [
      { service: "6 Treatments with PureStrides", price: "$450" },
      { service: "6 Treatments with CMO", price: "$600" },
    ],
  },
  {
    category: "Neuropathy (Both Extremities)",
    note: "Six treatments recommended, twice weekly",
    items: [
      { service: "6 Treatments", price: "$600" },
      { service: "12 Treatments", price: "$1000" },
    ],
  },
];

const CashPay = () => {
  const ref = useFadeIn();

  return (
    <Layout>
      <div ref={ref}>
        <PageHeader
          title="Transparent Cash-Pay Pricing"
          subtitle="At Infinity Foot and Ankle, we accept most insurances, but we understand that some patients may not have insurance or may elect to use a cash-pay model."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Cash Pay" },
          ]}
        />

        {/* Vaporox CTA */}
        <section className="section-padding">
          <div className="container-luxury text-center fade-up">
            <p className="heading-sub mb-4">Innovation</p>
            <h2 className="heading-section mb-6">The New Standard in Wound Care</h2>
            <div className="divider-thin mb-6" />
            <p className="body-text max-w-lg mx-auto mb-8">
              Next-generation patented and FDA-cleared technology. Now available at our clinic.
            </p>
            <a href="https://vaporox.com/for-patients" target="_blank" rel="noopener noreferrer">
              <img src={vaporox} alt="VapoRox Wound Care" className="h-20 w-auto mx-auto hover:opacity-80 transition-opacity" />
            </a>
          </div>
        </section>

        {/* Standard Pricing */}
        <section className="section-padding">
          <div className="container-luxury max-w-4xl">
            {pricingData.map((group) => (
              <div key={group.category} className="mb-12 fade-up">
                <h2 className="font-serif text-2xl md:text-3xl font-light text-secondary mb-6">
                  {group.category}
                </h2>
                <div className="border-t border-border">
                  {group.items.map((item) => (
                    <div
                      key={item.service}
                      className="flex items-baseline justify-between py-4 border-b border-border/50"
                    >
                      <div>
                        <p className="font-sans text-base text-foreground">{item.service}</p>
                        {item.note && (
                          <p className="text-sm text-muted-foreground mt-1">{item.note}</p>
                        )}
                      </div>
                      <p className="font-serif text-xl text-primary font-medium ml-4">{item.price}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Laser Treatment Packages */}
        <section className="section-padding section-alt">
          <div className="container-luxury max-w-4xl">
            <div className="text-center mb-12 fade-up">
              <p className="heading-sub mb-4">Specialty</p>
              <h2 className="heading-section mb-6">Remy Laser Treatment Packages</h2>
              <div className="divider-thin mb-6" />
              <p className="body-text max-w-2xl mx-auto">
                Remy Laser treatment packages are diagnosis dependent and not covered by insurance.
              </p>
            </div>

            {laserData.map((group) => (
              <div key={group.category} className="mb-12 fade-up">
                <h3 className="font-serif text-xl md:text-2xl font-light text-secondary mb-2">
                  {group.category}
                </h3>
                {group.note && (
                  <p className="text-sm text-muted-foreground mb-4">{group.note}</p>
                )}
                <div className="border-t border-border">
                  {group.items.map((item) => (
                    <div
                      key={item.service}
                      className="flex items-baseline justify-between py-4 border-b border-border/50"
                    >
                      <p className="font-sans text-base text-foreground">{item.service}</p>
                      <p className="font-serif text-xl text-primary font-medium ml-4">{item.price}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <p className="text-sm text-muted-foreground text-center mt-8 fade-up">
              Pricing subject to change without notice. Please contact our office for full details.
            </p>
          </div>
        </section>



        {/* CTA */}
        <section className="section-padding bg-secondary">
          <div className="container-luxury text-center fade-up">
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-primary-foreground mb-6">
              Questions About Pricing?
            </h2>
            <p className="text-lg font-sans font-light text-primary-foreground/70 mb-10 max-w-lg mx-auto">
              Contact our office for more information about our cash-pay options.
            </p>
            <Link
              to="/request-an-appointment"
              className="inline-block px-10 py-4 bg-primary text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-primary/90 transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default CashPay;
