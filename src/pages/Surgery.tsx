import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { useFadeIn } from "@/hooks/use-fade-in";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
    Stethoscope,
    User,
    Building2,
    Syringe,
    AlertTriangle,
    ClipboardList,
    HeartPulse,
    Phone,
} from "lucide-react";

const financialCards = [
    {
        icon: User,
        title: "The Surgeon",
        description:
            "Dr. Patel's professional fee for performing the procedure and providing post-operative care.",
    },
    {
        icon: Syringe,
        title: "The Anesthesiologist",
        description:
            "Fee for anesthesia services and monitoring during your procedure.",
    },
    {
        icon: Building2,
        title: "The Facility",
        description:
            "Surgery center or hospital charges for the operating room and equipment.",
    },
];

const preOpInstructions = [
    "You may need to get a History and Physical from your PCP.",
    "You will need an EKG, CBC, Chem 7, and Pregnancy Test if applicable.",
    "You will not need to register at the center prior to surgery. We will preregister for you. They will call you 24-48 hours before the surgery.",
    "You will need a ride to/from the surgery center. They will give you an arrival time.",
    "Do not eat or drink 12 hours prior to your surgery. No gum or mints. You may brush your teeth the morning of, however, do not swallow any water with the exception of below.",
    "Do not take any of your medications the day of surgery, with the exception of BLOOD PRESSURE MEDICATION. Take this with a small sip of water. Do not take any Diabetic medication.",
    "Bring all your medications with you in the original pill bottles, especially your Diabetic medications/insulin.",
    "Shower the morning of and wear loose clothing. No jewelry, or make up or toe polish.",
];

const postOpInstructions = [
    "Ice and Elevate your foot, 30 mins on/off during awake hours for the first week. MINIMAL walking.",
    "Do not get your dressings wet. If you do, please call the office. DO NOT CHANGE YOUR DRESSING UNLESS INSTRUCTED.",
    "Take your pain medication for the first two days as instructed, then as necessary after. You will be numb until you arrive home and eat. Take your medication with food.",
    "Take your other medications as you normally would, along with any new medications from us.",
    "If you are permitted to walk, please limit your activity to minimal for the first 2 weeks. Walk on your heel.",
];

const postOpWarnings = [
    "BLEEDING ON YOUR DRESSING",
    "INCREASED PAIN",
    "NAUSEA",
    "FEVERS or CHILLS",
];

const generalInstructions = [
    "Avoid aspirin or ibuprofen (Advil, Nuprin, Motrin) for 7 days prior to surgery.",
    "Avoid alcohol consumption for 3 days prior to surgery.",
];

const notifyConditions = [
    "Any history of heart disease, including mitral valve prolapse.",
    "You have a cardiac pacemaker.",
    "Any history of bleeding problems or taking any blood thinners.",
    "Any history of poor healing or bad scarring.",
    "Any history of herpes virus infection of the face (fever blisters, cold sores).",
];

const Surgery = () => {
    const ref = useFadeIn();

    return (
        <Layout>
            <Helmet>
                <title>Surgery Information | Infinity Foot & Ankle</title>
                <meta
                    name="description"
                    content="Comprehensive information about foot and ankle surgery at Infinity Foot & Ankle, from preparation to recovery."
                />
            </Helmet>
            <div ref={ref}>
                <PageHeader
                    title="Surgery Information"
                    subtitle="Comprehensive information about foot and ankle surgery, from preparation to recovery."
                    breadcrumbs={[
                        { label: "Home", href: "/" },
                        { label: "Surgery" },
                    ]}
                />

                {/* Intro Section */}
                <section className="section-padding">
                    <div className="container-luxury">
                        <div className="max-w-4xl mx-auto">
                            <div className="text-center mb-16 fade-up">
                                <p className="heading-sub mb-4">Surgical Care</p>
                                <h2 className="heading-section mb-6">
                                    Considering Foot Surgery?
                                </h2>
                                <div className="divider-thin" />
                            </div>

                            <div className="fade-up space-y-5 mb-16">
                                <p className="body-text text-sm leading-relaxed">
                                    After conservative treatments have been exhausted, one may
                                    need to consider surgical options.
                                </p>
                                <p className="body-text text-sm leading-relaxed">
                                    Although most foot and ankle surgery is minor, know all the
                                    risks and complications involved. Please make sure to ask all
                                    your concerns.
                                </p>
                                <p className="body-text text-sm leading-relaxed">
                                    Again, it is the foot and carries all of our body weight, so
                                    be prepared for recovery time. Most cases are 6-8 weeks, but
                                    each patient and case can vary.
                                </p>
                                <p className="body-text text-sm leading-relaxed">
                                    Finally, know that you will need help, especially the first
                                    few days.
                                </p>
                            </div>

                            {/* Financial Consideration */}
                            <div className="fade-up mb-16">
                                <h3 className="font-serif text-xl font-medium text-secondary mb-6 flex items-center gap-3">
                                    <Stethoscope
                                        className="w-6 h-6 text-primary"
                                        strokeWidth={1.5}
                                    />
                                    Financial Consideration
                                </h3>
                                <p className="body-text text-sm mb-8 leading-relaxed">
                                    If you are planning to have your surgery at a surgery center or
                                    hospital, there are usually three charges involved:
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                    {financialCards.map((card) => (
                                        <div
                                            key={card.title}
                                            className="text-center p-8 rounded-lg border border-border hover:border-primary/30 transition-all duration-300"
                                        >
                                            <card.icon
                                                className="w-8 h-8 text-primary mx-auto mb-4"
                                                strokeWidth={1.5}
                                            />
                                            <h4 className="font-serif text-lg font-medium text-secondary mb-3">
                                                {card.title}
                                            </h4>
                                            <p className="body-text text-sm">{card.description}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="bg-muted/30 rounded-lg p-6 border border-border">
                                    <p className="body-text text-sm leading-relaxed">
                                        When you schedule your surgery, we will provide you an
                                        estimate of the surgeon's portion as well as contact
                                        information for the anesthesiologist and facility charge
                                        estimates directly. Keep in mind that if you have a
                                        deductible, you may be responsible for meeting the deductible
                                        before your insurance pays. Since the facility is usually the
                                        majority of the cost, payment arrangements can be made with
                                        them directly before your surgery.
                                    </p>
                                </div>
                            </div>

                            {/* General Instructions */}
                            <div className="fade-up mb-16">
                                <h3 className="font-serif text-xl font-medium text-secondary mb-6 flex items-center gap-3">
                                    <AlertTriangle
                                        className="w-6 h-6 text-primary"
                                        strokeWidth={1.5}
                                    />
                                    General Instructions Prior to and After Foot Surgery
                                </h3>
                                <div className="space-y-6">
                                    <ul className="space-y-3">
                                        {generalInstructions.map((item, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                                                <span className="body-text text-sm">{item}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div>
                                        <p className="body-text text-sm font-semibold mb-3">
                                            Please notify the doctor if any of the following conditions
                                            exist:
                                        </p>
                                        <ul className="space-y-3">
                                            {notifyConditions.map((item, i) => (
                                                <li key={i} className="flex items-start gap-3">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                                                    <span className="body-text text-sm">{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <p className="body-text text-sm leading-relaxed italic">
                                        If you develop any illness with fever less than 48 hours
                                        prior to the foot surgery, please call to reschedule. If you
                                        have any questions, please feel free to call the office.
                                    </p>
                                </div>
                            </div>

                            {/* Pre-Op Instructions */}
                            <div className="fade-up mb-16">
                                <h3 className="font-serif text-xl font-medium text-secondary mb-6 flex items-center gap-3">
                                    <ClipboardList
                                        className="w-6 h-6 text-primary"
                                        strokeWidth={1.5}
                                    />
                                    Foot Surgery Pre-Op Instructions
                                </h3>
                                <ul className="space-y-3">
                                    {preOpInstructions.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                                            <span className="body-text text-sm">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Post-Op Instructions */}
                            <div className="fade-up mb-16">
                                <h3 className="font-serif text-xl font-medium text-secondary mb-6 flex items-center gap-3">
                                    <HeartPulse
                                        className="w-6 h-6 text-primary"
                                        strokeWidth={1.5}
                                    />
                                    Foot Surgery Post-Op Instructions
                                </h3>
                                <ul className="space-y-3 mb-6">
                                    {postOpInstructions.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                                            <span className="body-text text-sm">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                                    <p className="text-sm font-sans font-semibold text-red-700 mb-3 flex items-center gap-2">
                                        <Phone className="w-4 h-4" />
                                        Call us immediately if you notice:
                                    </p>
                                    <ul className="space-y-2">
                                        {postOpWarnings.map((item, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 shrink-0" />
                                                <span className="text-sm font-sans font-semibold text-red-700">
                                                    {item}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* CTA */}
                            <div className="fade-up bg-muted/30 rounded-lg p-8 md:p-12 border border-border text-center">
                                <h3 className="font-serif text-xl font-medium text-secondary mb-4">
                                    Schedule a Surgical Consultation
                                </h3>
                                <p className="body-text text-sm mb-6">
                                    Ready to discuss your surgical options? Schedule a consultation
                                    with our experienced team.
                                </p>
                                <Link
                                    to="/request-an-appointment"
                                    className="inline-block px-10 py-4 bg-primary text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-primary/90 transition-all duration-300"
                                >
                                    Request Consultation →
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </Layout>
    );
};

export default Surgery;
