import { HeroSection } from "@/components/public/HeroSection";
import { QuickActionsSection } from "@/components/public/QuickActionsSection";
import { PartnersSection } from "@/components/public/PartnersSection";
import { HumanCenteredSection } from "@/components/public/HumanCenteredSection";
import { AboutSection } from "@/components/public/AboutSection";
import { ServicesSection } from "@/components/public/ServicesSection";
import { FeaturesSection } from "@/components/public/FeaturesSection";
import { WhyChooseUsSection } from "@/components/public/WhyChooseUsSection";
import { ATMCardSection } from "@/components/public/ATMCardSection";
import { ImpactSection } from "@/components/public/ImpactSection";
import { MobileAppSection } from "@/components/public/MobileAppSection";
import { TestimonialsSection } from "@/components/public/TestimonialsSection";
import { TrustSection } from "@/components/public/TrustSection";
import { CTASection } from "@/components/public/CTASection";

const Index = () => {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <QuickActionsSection />
      <PartnersSection />
      <HumanCenteredSection />
      <AboutSection />
      <ServicesSection />
      <FeaturesSection />
      <WhyChooseUsSection />
      <ATMCardSection />
      <ImpactSection />
      <TrustSection />
      <MobileAppSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
};

export default Index;
