import { useState, useRef, useEffect, useCallback, FormEvent } from "react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { useFadeIn } from "@/hooks/use-fade-in";
import { Helmet } from "react-helmet-async";
import { Phone } from "lucide-react";

declare global {
    interface Window {
        grecaptcha: {
            render: (container: HTMLElement, params: { sitekey: string }) => number;
            getResponse: (widgetId?: number) => string;
            reset: (widgetId?: number) => void;
            ready: (callback: () => void) => void;
        };
    }
}

const RECAPTCHA_SITE_KEY = "6Lcumm4sAAAAAEI4vmAao_yJkshUO8Y3FppOTc0A";

const RequestAppointment = () => {
    const ref = useFadeIn();
    const formRef = useRef<HTMLFormElement>(null);
    const recaptchaRef = useRef<HTMLDivElement>(null);
    const recaptchaWidgetId = useRef<number | null>(null);
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    // Render reCAPTCHA explicitly when script is ready
    const renderRecaptcha = useCallback(() => {
        if (
            recaptchaRef.current &&
            window.grecaptcha &&
            window.grecaptcha.render &&
            recaptchaWidgetId.current === null
        ) {
            try {
                recaptchaWidgetId.current = window.grecaptcha.render(recaptchaRef.current, {
                    sitekey: RECAPTCHA_SITE_KEY,
                });
            } catch {
                // Already rendered, ignore
            }
        }
    }, []);

    useEffect(() => {
        // Wait for grecaptcha to be ready
        const checkRecaptcha = () => {
            if (window.grecaptcha && window.grecaptcha.render) {
                renderRecaptcha();
            } else {
                // Retry after a short delay
                setTimeout(checkRecaptcha, 500);
            }
        };
        checkRecaptcha();

        return () => {
            recaptchaWidgetId.current = null;
        };
    }, [renderRecaptcha]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        // Check reCAPTCHA
        let recaptchaResponse = "";
        try {
            recaptchaResponse = window.grecaptcha?.getResponse(recaptchaWidgetId.current ?? undefined) || "";
        } catch {
            // grecaptcha not available
        }

        if (!recaptchaResponse) {
            alert("Please verify that you are not a robot.");
            return;
        }

        setSubmitting(true);

        try {
            const formData = new FormData(formRef.current!);
            formData.set("g-recaptcha-response", recaptchaResponse);
            await fetch("https://fastapi.ameegolabs.com/webhook/infinityfoot-ankle", {
                method: "POST",
                body: formData,
            });
        } catch {
            // Show thank you even on error (matches original behavior)
        } finally {
            setSubmitted(true);
            setSubmitting(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <Layout>
            <Helmet>
                <title>Request an Appointment | Infinity Foot & Ankle</title>
                <meta
                    name="description"
                    content="Schedule your appointment with Infinity Foot & Ankle. Fill out our online form and our team will contact you to confirm."
                />
            </Helmet>
            <div ref={ref}>
                <PageHeader
                    title="Request an Appointment"
                    subtitle="Fill out the form below and our team will contact you to confirm your appointment."
                    breadcrumbs={[
                        { label: "Home", href: "/" },
                        { label: "Request an Appointment" },
                    ]}
                />

                <section className="section-padding">
                    <div className="container-luxury">
                        <div className="max-w-3xl mx-auto">
                            {/* Notice Banner */}
                            <div className="fade-up bg-red-50 border border-red-200 rounded-lg p-5 mb-10 text-center">
                                <p className="text-red-700 text-sm font-sans font-semibold leading-relaxed">
                                    If you need an appointment in the next 24 hours, please do not
                                    use this form. Please call our office at{" "}
                                    <a
                                        href="tel:+19722745708"
                                        className="underline hover:text-red-900 transition-colors inline-flex items-center gap-1"
                                    >
                                        <Phone className="w-3.5 h-3.5" />
                                        972-274-5708
                                    </a>{" "}
                                    to schedule an appointment.
                                </p>
                            </div>

                            {/* Thank You Message */}
                            {submitted ? (
                                <div className="text-center py-20 animate-fade-in">
                                    <h2 className="font-serif text-3xl md:text-4xl font-medium text-primary mb-6">
                                        Appointment Request Received
                                    </h2>
                                    <p className="body-text text-base mb-3">
                                        Thank you for submitting your appointment request.
                                    </p>
                                    <p className="body-text text-base mb-3">
                                        Our team will contact you shortly to confirm.
                                    </p>
                                    <p className="font-serif text-lg font-medium text-secondary mt-6">
                                        Infinity Foot & Ankle
                                    </p>
                                </div>
                            ) : (
                                /* Appointment Form */
                                <form
                                    ref={formRef}
                                    onSubmit={handleSubmit}
                                    className="fade-up space-y-6"
                                >
                                    {/* Patient Type */}
                                    <div>
                                        <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                                            Patient Type <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            name="patient_type"
                                            required
                                            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                        >
                                            <option value="">Select</option>
                                            <option>New Patient</option>
                                            <option>Existing Patient</option>
                                        </select>
                                    </div>

                                    {/* Location */}
                                    <div>
                                        <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                                            Location <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            name="location"
                                            required
                                            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                        >
                                            <option value="">Select Location</option>
                                            <option value="Dallas">Dallas</option>
                                            <option value="DeSoto">DeSoto</option>
                                            <option value="Sunnyvale">Sunnyvale</option>
                                        </select>
                                    </div>

                                    {/* Name Section */}
                                    <div className="pt-4 border-t border-border">
                                        <h3 className="font-serif text-lg font-medium text-secondary mb-4">
                                            Name
                                        </h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            <div>
                                                <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                                                    First Name <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    type="text"
                                                    name="first_name"
                                                    required
                                                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                                                    Last Name <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    type="text"
                                                    name="last_name"
                                                    required
                                                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Date of Birth */}
                                    <div>
                                        <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                                            Date of Birth <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="date"
                                            name="dob"
                                            required
                                            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                        />
                                    </div>

                                    {/* Address Section */}
                                    <div className="pt-4 border-t border-border">
                                        <h3 className="font-serif text-lg font-medium text-secondary mb-4">
                                            Address
                                        </h3>
                                        <div className="space-y-5">
                                            <div>
                                                <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                                                    Street Address{" "}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    type="text"
                                                    name="street"
                                                    required
                                                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                                                    Address Line 2
                                                </label>
                                                <input
                                                    type="text"
                                                    name="address2"
                                                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                                />
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                                <div>
                                                    <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                                                        City <span className="text-red-500">*</span>
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="city"
                                                        required
                                                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                                                        State / Province / Region{" "}
                                                        <span className="text-red-500">*</span>
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="state"
                                                        required
                                                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                                    />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                                <div>
                                                    <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                                                        ZIP / Postal Code{" "}
                                                        <span className="text-red-500">*</span>
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="zip"
                                                        required
                                                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                                                        Country <span className="text-red-500">*</span>
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="country"
                                                        required
                                                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Contact Section */}
                                    <div className="pt-4 border-t border-border">
                                        <h3 className="font-serif text-lg font-medium text-secondary mb-4">
                                            Contact
                                        </h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            <div>
                                                <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                                                    Phone <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    required
                                                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                                                    Email <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    required
                                                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Appointment Details */}
                                    <div className="pt-4 border-t border-border">
                                        <h3 className="font-serif text-lg font-medium text-secondary mb-4">
                                            Appointment Details
                                        </h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            <div>
                                                <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                                                    Preferred Date{" "}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    type="date"
                                                    name="preferred_date"
                                                    required
                                                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                                                    Time of Day{" "}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <select
                                                    name="time_of_day"
                                                    required
                                                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                                >
                                                    <option value="">Select</option>
                                                    <option>Morning</option>
                                                    <option>Afternoon</option>
                                                    <option>Evening</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Insurance Information */}
                                    <div className="pt-4 border-t border-border">
                                        <h3 className="font-serif text-lg font-medium text-secondary mb-4">
                                            Insurance Information{" "}
                                            <span className="text-sm font-sans font-normal text-muted-foreground">
                                                (New Patients)
                                            </span>
                                        </h3>
                                        <div className="space-y-5">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                                <div>
                                                    <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                                                        Insurance Company
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="insurance_company"
                                                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                                                        ID / Subscriber Number
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="subscriber_id"
                                                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                                                    Group Number
                                                </label>
                                                <input
                                                    type="text"
                                                    name="group_number"
                                                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Additional Information */}
                                    <div>
                                        <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                                            Additional Information
                                        </label>
                                        <textarea
                                            name="additional_info"
                                            rows={4}
                                            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-vertical min-h-[100px]"
                                        />
                                    </div>

                                    {/* reCAPTCHA */}
                                    <div>
                                        <div ref={recaptchaRef}></div>
                                    </div>

                                    {/* Submit Button */}
                                    <div className="text-center pt-4">
                                        <button
                                            type="submit"
                                            disabled={submitting}
                                            className="inline-block px-10 py-4 bg-primary text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-primary/90 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                                        >
                                            {submitting
                                                ? "Submitting..."
                                                : "Submit Appointment Request"}
                                        </button>
                                    </div>
                                </form>
                            )}

                            {/* Info Text */}
                            <div className="fade-up mt-12 pt-8 border-t border-border">
                                <p className="body-text text-xs leading-relaxed mb-3">
                                    In order for Infinity Foot and Ankle physicians to provide you
                                    with the best care possible, we ask that you make every effort
                                    to keep your scheduled appointments and arrive in a timely
                                    manner.
                                </p>
                                <p className="body-text text-xs leading-relaxed">
                                    New patients can download and print forms prior to coming to
                                    an appointment.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </Layout>
    );
};

export default RequestAppointment;
