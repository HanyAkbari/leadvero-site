import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CinematicBanner from "@/components/ui/CinematicBanner";
import HeroSection from "@/components/sections/HeroSection";
import ContactSection from "@/components/sections/ContactSection";

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">

      {/* Cinematic Banner */}

      <CinematicBanner eager />

      {/* Navigation */}

      <Header />

      <main className="flex-1">

        {/* Hero Section */}

        <HeroSection
          eyebrow="Contact Us"
          title="Let's connect."
          subtitle="Let's build something."
          description="Tell us about your business, your goals, and your next big idea. Together, we can turn your vision into meaningful digital solutions."
        />

        {/* Contact Section */}

        <ContactSection />

      </main>

      {/* Footer */}

      <Footer />

    </div>
  );
}

