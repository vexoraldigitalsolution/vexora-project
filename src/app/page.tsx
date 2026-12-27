import {
  CtaBanner,
  FeaturedWork,
  HeroSection,
  ProcessSection,
  ServicesGrid,
  Testimonials,
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesGrid />
      <FeaturedWork />
      <ProcessSection />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
