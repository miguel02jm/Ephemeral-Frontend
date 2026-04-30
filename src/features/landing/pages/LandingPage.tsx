import HeroSection from "@/features/landing/components/HeroSection";
import FeaturesSection from "@/features/landing/components/FeaturesSection";
import TestimonialsSection from "@/features/landing/components/TestimonialsSection";
import FooterSection from "@/features/landing/components/FooterSection";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <HeroSection />
      <FeaturesSection />
      <TestimonialsSection />
      <FooterSection />
    </main>
  );
}
