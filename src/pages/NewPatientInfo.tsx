import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { useFadeIn } from "@/hooks/use-fade-in";
import { FileText, ClipboardList, Clock, CreditCard, Stethoscope, AlertTriangle, Download } from "lucide-react";

const checklist = [
  "Photo ID (driver's license or passport)",
  "Insurance card (front and back)",
  "List of current medications",
  "Relevant medical records or imaging",
  "Referral form (if required by your plan)",
  "Completed patient intake forms (if downloaded)",
];

const patientForms = [
  { name: "New Patient Health Forms", file: "/new-patient-health-forms-2025.pdf" },
  { name: "HIPAA & Medical Release", file: "/HIPPA-and-Med-release-2025.pdf" },
  { name: "Patient Responsibility / No-Show Policy", file: "/patient-responsiblity-no-show-2025.pdf" },
  { name: "Authorization Request", file: "/Authorization-Request.pdf" },
  { name: "FMLA Request Form", file: "/FMLA-Request-2025.pdf" },
  { name: "Medical Records Charges", file: "/medical-records-charges.pdf" },
];

const NewPatientInfo = () => {
  const ref = useFadeIn();

  return (
    <Layout>
      <div ref={ref}>
        <PageHeader
          title="New Patient Information"
          subtitle="We're glad you chose Infinity Foot & Ankle. Here's everything you need to know to prepare for your first visit."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "New Patients" },
            { label: "New Patient Information" },
          ]}
        />

        {/* What to Expect */}
        <section className="section-padding">
          <div className="container-luxury">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16 fade-up">
                <p className="heading-sub mb-4">Your First Visit</p>
                <h2 className="heading-section mb-6">What to Expect</h2>
                <div className="divider-thin" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 fade-up">
                {[
                  { icon: Clock, title: "Arrive Early", desc: "Please arrive 15 minutes before your scheduled appointment to complete any remaining paperwork." },
                  { icon: Stethoscope, title: "Comprehensive Exam", desc: "Your doctor will perform a thorough examination and discuss a personalized treatment plan." },
                  { icon: CreditCard, title: "Payment & Insurance", desc: "Co-pays are due at the time of service. We accept cash, checks, and major credit cards." },
                ].map((item) => (
                  <div key={item.title} className="text-center p-8 rounded-lg border border-border hover:border-primary/30 transition-all duration-300">
                    <item.icon className="w-8 h-8 text-primary mx-auto mb-4" strokeWidth={1.5} />
                    <h3 className="font-serif text-lg font-medium text-secondary mb-3">{item.title}</h3>
                    <p className="body-text text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="fade-up mb-16">
                <h3 className="font-serif text-xl font-medium text-secondary mb-6 flex items-center gap-3">
                  <ClipboardList className="w-6 h-6 text-primary" strokeWidth={1.5} />What to Bring
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {checklist.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span className="body-text text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Patient Forms - with PDF downloads */}
              <div className="fade-up mb-16">
                <h3 className="font-serif text-xl font-medium text-secondary mb-6 flex items-center gap-3">
                  <FileText className="w-6 h-6 text-primary" strokeWidth={1.5} />Patient Forms
                </h3>
                <p className="body-text text-sm mb-6">Save time at your visit by downloading and completing the forms below before your appointment.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {patientForms.map((form) => (
                    <a
                      key={form.name}
                      href={form.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 rounded-lg border border-border hover:border-primary/30 hover:shadow-sm transition-all duration-300 group"
                    >
                      <FileText className="w-5 h-5 text-primary shrink-0" strokeWidth={1.5} />
                      <span className="body-text text-sm font-medium group-hover:text-primary transition-colors">{form.name}</span>
                      <Download className="w-4 h-4 text-muted-foreground group-hover:text-primary ml-auto shrink-0 transition-colors" strokeWidth={1.5} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Patient Form Completion Policy */}
              <div className="fade-up mb-16">
                <h3 className="font-serif text-xl font-medium text-secondary mb-6 flex items-center gap-3">
                  <AlertTriangle className="w-6 h-6 text-primary" strokeWidth={1.5} />Patient Form Completion Policy
                </h3>
                <div className="bg-muted/30 rounded-lg p-8 border border-border space-y-5">
                  <p className="body-text text-sm">
                    In response to increasing demands for the completion of medical forms, which require increased administrative time and financial resources, Infinity Foot and Ankle has adopted a policy to charge for these services. We request that you are aware of the following:
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span className="body-text text-sm">Submit the form request above with your FMLA paperwork well in advance of when they are needed. Every attempt will be made to have them as soon as possible, but within <strong>7 business days</strong>.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span className="body-text text-sm">Patients must complete all of their information prior to submitting the form. Payment is required prior to completion of the form. Your insurance company <strong>WILL NOT</strong> be billed as they do not reimburse for the time and judgment that are required to complete these forms.</span>
                    </li>
                  </ul>
                  <div className="mt-4">
                    <p className="body-text text-sm font-semibold mb-3">The following fees apply:</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-start gap-3 p-4 rounded-lg border border-border bg-background">
                        <CreditCard className="w-5 h-5 text-primary shrink-0 mt-0.5" strokeWidth={1.5} />
                        <div>
                          <p className="text-sm font-sans font-semibold text-foreground">$10.00</p>
                          <p className="body-text text-xs mt-1">Simple forms (1 page with no clinical judgment)<br />Ex: Handicap for DMV</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-4 rounded-lg border border-border bg-background">
                        <CreditCard className="w-5 h-5 text-primary shrink-0 mt-0.5" strokeWidth={1.5} />
                        <div>
                          <p className="text-sm font-sans font-semibold text-foreground">$50.00</p>
                          <p className="body-text text-xs mt-1">Multi-part forms (requiring clinical decision and/or patient input)<br />Ex: Disability forms, FMLA, etc.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Request Appointment */}
              <div className="fade-up bg-muted/30 rounded-lg p-8 md:p-12 border border-border">
                <h3 className="font-serif text-xl font-medium text-secondary mb-4">Request Your Appointment Online</h3>
                <p className="body-text text-sm mb-6">Ready to schedule? Click below to fill out our online appointment request form.</p>
                <a
                  href="https://www.infinityfootandankle.com/request-an-appointment/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-8 py-3 bg-primary text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-primary/90 transition-all duration-300"
                >
                  Request Appointment →
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default NewPatientInfo;
