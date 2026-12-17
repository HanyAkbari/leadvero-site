import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CinematicBanner from "@/components/ui/CinematicBanner";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import AboutSection from "@/components/sections/AboutSection";
import ProcessSection from "@/components/sections/ProcessSection";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">

      {/* Cinematic Banner */}

      <CinematicBanner eager />

      {/* Navigation */}

      <Header />

      <main className="flex-1">

        {/* Hero Section */}

        <HeroSection
          eyebrow="Design · Technology · Intelligence"
          title="Built for growth."
          subtitle="Designed for the future."
          description="Transforming businesses through digital marketing, innovative web experiences, and intelligent AI automation."
          primaryAction={{
            label: "Explore Services",
            href: "/services",
            showIcon: true,
          }}
          secondaryAction={{
            label: "View Our Work",
            href: "/portfolio",
            showIcon: false,
          }}
        />

        {/* Services Section */}

        <ServicesSection />

        {/* Portfolio Section */}

        <PortfolioSection />

        {/* About Section */}

        <AboutSection />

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

