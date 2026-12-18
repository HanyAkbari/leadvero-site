import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CinematicBanner from "@/components/ui/CinematicBanner";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ProcessSection from "@/components/sections/ProcessSection";
import CTASection from "@/components/sections/CTASection";

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">

      {/* Cinematic Banner */}

      <CinematicBanner eager />

      {/* Navigation */}

      <Header />

      <main className="flex-1">

        {/* Hero Section */}

        <HeroSection
          eyebrow="Our Services"
          title="Digital solutions."
          subtitle="Built for your growth."
          description="From digital marketing and web development to AI-powered automation, we deliver intelligent solutions designed to move your business forward."
          primaryAction={{
            label: "Start A Project",
            href: "/contact#project-inquiry",
            showIcon: true,
          }}
          secondaryAction={{
            label: "View Our Work",
            href: "/portfolio",
            showIcon: false,
          }}
        />

        {/* Services Section */}

        <ServicesSection variant="services" />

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

