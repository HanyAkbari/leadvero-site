import {
  CodeXml,
  Bot,
  Target,
  Search,
  PenTool,
  Rocket,
} from "lucide-react";

import ServiceCard from "@/components/ui/ServiceCard";
import PortfolioCard from "@/components/ui/PortfolioCard";
import ProcessCard from "@/components/ui/ProcessCard";

export default function CardPreview() {
  return (
    <main className="min-h-screen bg-background px-6 py-16">
      <div className="mx-auto max-w-[1200px]">

        <h1 className="mb-12 text-3xl font-semibold">
          LeadVero — Card Preview
        </h1>

        {/* Service Cards */}

        <section id="service-cards">

          <h2 className="mb-8 text-2xl font-semibold">
            Service Cards
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            <ServiceCard
              icon={CodeXml}
              title="Website Development"
              description="Modern, responsive websites built for performance and growth."
              href="#service-cards"
            />

            <ServiceCard
              icon={Bot}
              title="AI Chatbots"
              description="Intelligent AI assistants designed to engage visitors and automate customer interactions."
              href="#service-cards"
            />

            <ServiceCard
              icon={Target}
              title="AI Lead Capture"
              description="Smart lead capture systems designed to convert visitors into potential customers."
              href="#service-cards"
            />

          </div>

        </section>

        <hr className="my-16 border-border" />

        {/* Portfolio Cards */}

        <section id="portfolio-cards">

          <h2 className="mb-8 text-2xl font-semibold">
            Portfolio Cards
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            <PortfolioCard
              image="/images/portfolio/modern-business-website.webp"
              imageAlt="Modern business website design"
              category="Website Development"
              title="Modern Business Website"
              description="A modern digital experience designed for performance, usability, and growth."
              href="#portfolio-cards"
            />

            <PortfolioCard
              image="/images/portfolio/lead-capture-system.webp"
              imageAlt="AI-powered lead capture system"
              category="AI Lead Capture"
              title="AI-Powered Lead Capture System"
              description="An intelligent lead capture solution designed to streamline customer engagement and generate business opportunities."
              href="#portfolio-cards"
            />

          </div>

        </section>

        <hr className="my-16 border-border" />

        {/* Process Cards */}

        <section id="process-cards">

          <h2 className="mb-8 text-2xl font-semibold">
            Process Cards
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            <ProcessCard
              icon={Search}
              step={1}
              title="Discover"
              description="Understand your business, challenges, and goals."
            />

            <ProcessCard
              icon={PenTool}
              step={2}
              title="Design"
              description="Create a strategic solution tailored to your business needs."
            />

            <ProcessCard
              icon={CodeXml}
              step={3}
              title="Develop"
              description="Build and test your solution with precision and attention to detail."
            />

            <ProcessCard
              icon={Rocket}
              step={4}
              title="Launch"
              description="Deploy your solution and prepare your business for growth."
            />

          </div>

        </section>

      </div>
    </main>
  );
}

