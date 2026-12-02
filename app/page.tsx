import HeroSection from "@/components/sections/HeroSection";
import PartnersMarquee from "@/components/sections/PartnersMarquee";
import AboutOverview from "@/components/sections/AboutOverview";
import ServicesOverview from "@/components/sections/ServicesOverview";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import TechStackGrid from "@/components/sections/TechStackGrid";
import TestimonialsSlider from "@/components/sections/TestimonialsSlider";
import CtaBanner from "@/components/sections/CtaBanner";

export default function HomePage() {
  return (
    <>
      {/* 1. Full-Screen 3D Hero Section */}
      <HeroSection />

      {/* 2. Trusted Partners / Client Logos Marquee */}
      <PartnersMarquee />

      {/* 3. About Soft Solution Overview */}
      <AboutOverview />

      {/* 4. Our Services Overview (12 Services with filters) */}
      <ServicesOverview />

      {/* 5. Featured Projects & Case Studies */}
      <FeaturedProjects />

      {/* 6. Why Choose Us (6 Pillars) */}
      <WhyChooseUs />

      {/* 7. Our Development Process (6 Steps) */}
      <ProcessTimeline />

      {/* 8. Technology Stack Grid */}
      <TechStackGrid />

      {/* 9. Client Testimonials Slider */}
      <TestimonialsSlider />

      {/* 10. High-Impact Call to Action */}
      <CtaBanner />
    </>
  );
}
