import Button from "@/components/ui/Button";
import PortfolioCard from "@/components/ui/PortfolioCard";

type PortfolioSectionProps = {
  variant?: "home" | "portfolio";
};

const projects = [
  {
    id: "modern-business-website",
    image: "/images/portfolio/modern-business-website.webp",
    imageAlt:
      "Modern business website displayed on a laptop and smartphone",
    category: "Website Development",
    conceptCategory: "Web Development · Concept",
    title: "Modern Business Website",
    description:
      "A modern digital experience designed for performance, usability, and growth.",
    service: "web-development",
  },
  {
    id: "ai-lead-capture-system",
    image: "/images/portfolio/lead-capture-system.webp",
    imageAlt:
      "AI lead capture system and customer management dashboard",
    category: "Artificial Intelligence",
    conceptCategory: "Artificial Intelligence · Concept",
    title: "AI Lead Capture System",
    description:
      "An intelligent conversational experience designed to capture leads, qualify prospects, and automate customer engagement.",
    service: "ai-lead-capture",
  },
];

export default function PortfolioSection({
  variant = "home",
}: PortfolioSectionProps) {
  const isPortfolioPage = variant === "portfolio";

  return (
    <section className="lv-section" id="portfolio">
      <div className="lv-container lv-section-stack">

        {/* Section Heading */}

        <div className="lv-section-heading">

          <p className="lv-eyebrow">
            {isPortfolioPage
              ? "Featured Concepts"
              : "Selected Work"}
          </p>

          <h2 className="lv-section-title">
            <span>Ideas into reality.</span>
            <span>Digital experiences that matter.</span>
          </h2>

          <p className="lv-body">
            {isPortfolioPage
              ? "Explore concept projects showcasing our approach to design, development, and intelligent automation."
              : "A showcase of creativity, technology, and purposeful design."}
          </p>

        </div>

        {/* Portfolio Grid */}

        <div className="lv-card-grid lv-portfolio-grid">
          {projects.map((project) => (
            <PortfolioCard
              key={project.id}
              id={isPortfolioPage ? project.id : undefined}
              image={project.image}
              imageAlt={project.imageAlt}
              category={
                isPortfolioPage
                  ? project.conceptCategory
                  : project.category
              }
              title={project.title}
              description={project.description}
              href={
                isPortfolioPage
                  ? `/contact?service=${project.service}#project-inquiry`
                  : `/portfolio#${project.id}`
              }
              actionLabel={
                isPortfolioPage
                  ? "Request Similar Solution"
                  : "View Project"
              }
            />
          ))}
        </div>

        {/* Section Action — Homepage Only */}

        {!isPortfolioPage && (
          <div className="lv-section-actions">
            <Button
              variant="secondary"
              href="/portfolio"
              showIcon
            >
              View All Projects
            </Button>
          </div>
        )}

      </div>
    </section>
  );
}

