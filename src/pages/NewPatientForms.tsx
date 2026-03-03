import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { useFadeIn } from "@/hooks/use-fade-in";
import { FileText, Download } from "lucide-react";
import { Link } from "react-router-dom";

const patientForms = [
    { name: "New Patient Health Forms", file: "/new-patient-health-forms-2025.pdf" },
    { name: "HIPAA & Medical Release", file: "/HIPPA-and-Med-release-2025.pdf" },
    { name: "Patient Responsibility / No-Show Policy", file: "/patient-responsiblity-no-show-2025.pdf" },
    { name: "Authorization Request", file: "/Authorization-Request.pdf" },
    { name: "FMLA Request Form", file: "/FMLA-Request-2025.pdf" },
    { name: "Medical Records Charges", file: "/medical-records-charges.pdf" },
];

const NewPatientForms = () => {
    const ref = useFadeIn();

    return (
        <Layout>
            <div ref={ref}>
                <PageHeader
                    title="New Patient Forms"
                    subtitle="Download and complete the forms below before your appointment to save time at your visit."
                    breadcrumbs={[
                        { label: "Home", href: "/" },
                        { label: "New Patients" },
                        { label: "New Patient Forms" },
                    ]}
                />

                <section className="section-padding">
                    <div className="container-luxury">
                        <div className="max-w-4xl mx-auto">
                            <div className="text-center mb-16 fade-up">
                                <p className="heading-sub mb-4">Downloadable Forms</p>
                                <h2 className="heading-section mb-6">Patient Forms</h2>
                                <div className="divider-thin" />
                            </div>

                            <div className="fade-up mb-16">
                                <p className="body-text text-sm mb-8 text-center max-w-2xl mx-auto">
                                    Please download and fill out the following forms prior to your visit. Bringing completed forms helps us serve you faster and more efficiently.
                                </p>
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

                            {/* Request Appointment */}
                            <div className="fade-up bg-muted/30 rounded-lg p-8 md:p-12 border border-border">
                                <h3 className="font-serif text-xl font-medium text-secondary mb-4">Request Your Appointment Online</h3>
                                <p className="body-text text-sm mb-6">Ready to schedule? Click below to fill out our online appointment request form.</p>
                                <Link
                                    to="/request-an-appointment"
                                    className="inline-block px-8 py-3 bg-primary text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-primary/90 transition-all duration-300"
                                >
                                    Request Appointment →
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </Layout>
    );
};

export default NewPatientForms;
