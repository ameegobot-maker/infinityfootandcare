import Layout from "@/components/Layout";
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/home/ServicesSection";
import ConditionsSection from "@/components/home/ConditionsSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import InsuranceSection from "@/components/home/InsuranceSection";
import CTASection from "@/components/home/CTASection";
import { useFadeIn } from "@/hooks/use-fade-in";

const Index = () => {
  const ref = useFadeIn();

  return (
    <Layout>
      <div ref={ref}>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ConditionsSection />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <InsuranceSection />
        <CTASection />
      </div>
    </Layout>
  );
};

export default Index;
