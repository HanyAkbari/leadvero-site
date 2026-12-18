import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CinematicBanner from "@/components/ui/CinematicBanner";
import HeroSection from "@/components/sections/HeroSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import CTASection from "@/components/sections/CTASection";

export default function PortfolioPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">

      {/* Cinematic Banner */}

      <CinematicBanner eager />

      {/* Navigation */}

      <Header />

      <main className="flex-1">

        {/* Hero Section */}

        <HeroSection
          eyebrow="Our Portfolio"
          title="Where ideas meet innovation."
          subtitle="Where vision becomes reality."
          description="Explore our digital concepts and solutions, where creativity, technology, and strategic thinking come together."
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

        {/* Portfolio Section */}

        <PortfolioSection variant="portfolio" />

        {/* CTA Section */}

        <CTASection />

      </main>

      {/* Footer */}

      <Footer />

    </div>
  );
}

