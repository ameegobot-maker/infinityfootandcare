import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { useFadeIn } from "@/hooks/use-fade-in";

const PrivacyPolicy = () => {
  const ref = useFadeIn();

  return (
    <Layout>
      <div ref={ref}>
        <PageHeader
          title="Privacy Policy"
          subtitle="How we protect your personal health information."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Privacy Policy" },
          ]}
        />

        <section className="section-padding">
          <div className="container-luxury max-w-3xl">
            <div className="fade-up prose prose-lg max-w-none">
              <p className="body-text mb-6">Infinity Foot & Ankle is committed to protecting the privacy and security of your personal health information. This Privacy Policy describes how we collect, use, and protect your information.</p>
              <h2 className="font-serif text-xl font-medium text-secondary mt-10 mb-4">Information We Collect</h2>
              <p className="body-text mb-6">We collect personal information necessary for providing you with quality medical care, including your name, contact information, medical history, insurance details, and treatment records.</p>
              <h2 className="font-serif text-xl font-medium text-secondary mt-10 mb-4">How We Use Your Information</h2>
              <p className="body-text mb-6">Your information is used to provide and coordinate your medical care, process insurance claims, communicate with you about appointments and treatment, and comply with legal requirements.</p>
              <h2 className="font-serif text-xl font-medium text-secondary mt-10 mb-4">HIPAA Compliance</h2>
              <p className="body-text mb-6">We comply with the Health Insurance Portability and Accountability Act (HIPAA) and maintain strict safeguards to protect your protected health information (PHI).</p>
              <h2 className="font-serif text-xl font-medium text-secondary mt-10 mb-4">Contact Us</h2>
              <p className="body-text">If you have questions about our privacy practices, please contact us at (972) 274-5708 or email info@infinityfootandankle.com.</p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default PrivacyPolicy;
