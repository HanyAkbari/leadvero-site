import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CinematicBanner from "@/components/ui/CinematicBanner";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProcessSection from "@/components/sections/ProcessSection";
import CTASection from "@/components/sections/CTASection";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">

      {/* Cinematic Banner */}

      <CinematicBanner eager />

      {/* Navigation */}

      <Header />

      <main className="flex-1">

        {/* Hero Section */}

        <HeroSection
          eyebrow="About LeadVero"
          title="Driven by innovation."
          subtitle="Defined by purpose."
          description="We combine creative strategy, modern technology, and artificial intelligence to help businesses grow, adapt, and succeed in an evolving digital world."
          primaryAction={{
            label: "Start A Project",
            href: "/contact#project-inquiry",
            showIcon: true,
          }}
          secondaryAction={{
            label: "Explore Services",
            href: "/services",
            showIcon: false,
          }}
        />

        {/* About Section */}

        <AboutSection variant="about" />

        {/* Process Section */}

        <ProcessSection />

        {/* CTA Section */}

        <CTASection />

      </main>

      {/* Footer */}

      <Footer />

    </div>
  );
}

