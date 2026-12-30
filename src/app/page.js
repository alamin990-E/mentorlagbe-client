import FeaturedTuitions from "@/component/home/FeaturedTuitions";
import HeroSection from "@/component/home/Hero";
import HowItWorks from "@/component/home/HowItWorks";
import PricingSection from "@/component/home/PricingSection";
import TopSubjects from "@/component/home/TopSubjects";


export default function Home() {
  return (
   <div>
      <HeroSection></HeroSection>
      <FeaturedTuitions></FeaturedTuitions>
      <PricingSection></PricingSection>
      <HowItWorks></HowItWorks>
      <TopSubjects></TopSubjects>
   </div>
  );
}
