import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Link } from "react-router-dom";
import { useFadeIn } from "@/hooks/use-fade-in";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { question: "What should I bring to my first appointment?", answer: "Please bring your photo ID, insurance card, a list of current medications, and any relevant medical records or imaging. Arrive 15 minutes early to complete paperwork." },
  { question: "Do you accept walk-in patients?", answer: "While we prefer appointments, we do accommodate urgent cases when possible. Please call our office at (972) 274-5708 to check availability." },
  { question: "What insurance plans do you accept?", answer: "We accept most major insurance plans including United Healthcare, Aetna, Blue Cross Blue Shield, Cigna, Medicare, Medicaid, Humana, and TriCare. Contact our office to verify your specific coverage." },
  { question: "How do I prepare for foot surgery?", answer: "Dr. Patel will provide detailed pre-surgical instructions. Generally, you should arrange transportation, fast as directed, and follow all medication guidelines provided during your pre-op consultation." },
  { question: "What are your payment options?", answer: "We accept cash, checks, and all major credit cards. We also offer payment plans for qualifying patients. Please speak with our billing department for details." },
];

const PatientResources = () => {
  const ref = useFadeIn();

  return (
    <Layout>
      <div ref={ref}>
        <PageHeader
          title="Patient Resources"
          subtitle="Everything you need to know before, during, and after your visit."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "New Patients" },
            { label: "Patient Resources" },
          ]}
        />

        {/* Quick Links */}
        <section className="section-padding">
          <div className="container-luxury">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 fade-up">
              <div className="p-8 rounded-lg border border-border text-center hover:border-primary/30 hover:shadow-md transition-all duration-300">
                <h3 className="font-serif text-lg font-medium text-secondary mb-3">New Patients</h3>
                <p className="body-text text-sm mb-6">Download forms and learn what to expect at your first visit.</p>
                <Link to="/request-an-appointment" className="text-sm font-sans font-semibold text-primary hover:text-secondary transition-colors">Get Started →</Link>
              </div>
              <div className="p-8 rounded-lg border border-border text-center hover:border-primary/30 hover:shadow-md transition-all duration-300">
                <h3 className="font-serif text-lg font-medium text-secondary mb-3">Insurance</h3>
                <p className="body-text text-sm mb-6">We accept most major insurance plans. Verify your coverage today.</p>
                <a href="tel:+19722745708" className="text-sm font-sans font-semibold text-primary hover:text-secondary transition-colors">Call to Verify →</a>
              </div>
              <div className="p-8 rounded-lg border border-border text-center hover:border-primary/30 hover:shadow-md transition-all duration-300">
                <h3 className="font-serif text-lg font-medium text-secondary mb-3">Payment Options</h3>
                <p className="body-text text-sm mb-6">Cash, checks, and major credit cards accepted. Payment plans available.</p>
                <a href="tel:+19722745708" className="text-sm font-sans font-semibold text-primary hover:text-secondary transition-colors">Learn More →</a>
              </div>
            </div>

            <div className="max-w-3xl mx-auto fade-up">
              <div className="text-center mb-12">
                <p className="heading-sub mb-4">FAQ</p>
                <h2 className="heading-section mb-6">Frequently Asked Questions</h2>
                <div className="divider-thin" />
              </div>
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="border border-border rounded-lg px-6 data-[state=open]:border-primary/30">
                    <AccordionTrigger className="font-serif text-base font-medium text-secondary hover:no-underline py-5">{faq.question}</AccordionTrigger>
                    <AccordionContent className="body-text text-sm pb-5">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-secondary">
          <div className="container-luxury text-center fade-up">
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-primary-foreground mb-6">Have More Questions?</h2>
            <p className="text-lg font-sans font-light text-primary-foreground/70 mb-10 max-w-lg mx-auto">Our friendly staff is ready to assist you. Give us a call or schedule online.</p>
            <Link to="/contact" className="inline-block px-10 py-4 bg-primary text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-primary/90 transition-all duration-300">Contact Us</Link>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default PatientResources;
