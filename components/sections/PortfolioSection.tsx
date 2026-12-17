import Button from "@/components/ui/Button";
import PortfolioCard from "@/components/ui/PortfolioCard";

const projects = [
  {
    image: "/images/portfolio/modern-business-website.webp",
    imageAlt:
      "Modern business website displayed on a laptop and smartphone",
    category: "Website Development",
    title: "Modern Business Website",
    description:
      "A modern digital experience designed for performance, usability, and growth.",
    href: "/portfolio#modern-business-website",
  },
  {
    image: "/images/portfolio/lead-capture-system.webp",
    imageAlt:
      "AI lead capture system and customer management dashboard",
    category: "Artificial Intelligence",
    title: "AI Lead Capture System",
    description:
      "An intelligent conversational experience designed to capture leads, qualify prospects, and automate customer engagement.",
    href: "/portfolio#ai-lead-capture-system",
  },
];

export default function PortfolioSection() {
  return (
    <section
      className="lv-section"
      id="portfolio"
    >
      <div className="lv-container lv-section-stack">

        {/* Section Heading */}

        <div className="lv-section-heading">
          <p className="lv-eyebrow">
            Selected Work
          </p>

          <h2 className="lv-section-title">
            <span>Ideas into reality.</span>
            <span>Digital experiences that matter.</span>
          </h2>

          <p className="lv-body">
            A showcase of creativity, technology,
            and purposeful design.
          </p>
        </div>

        {/* Portfolio Grid */}

        <div className="lv-card-grid lv-portfolio-grid">
          {projects.map((project) => (
            <PortfolioCard
              key={project.title}
              image={project.image}
              imageAlt={project.imageAlt}
              category={project.category}
              title={project.title}
              description={project.description}
              href={project.href}
            />
          ))}
        </div>

        {/* Section Action */}

        <div className="lv-section-actions">
          <Button
            variant="secondary"
            href="/portfolio"
            showIcon
          >
            View All Projects
          </Button>
        </div>

      </div>
    </section>
  );
}

