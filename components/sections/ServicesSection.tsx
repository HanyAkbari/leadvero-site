import {
  ChartNoAxesCombined,
  Megaphone,
  CodeXml,
  Workflow,
  PenTool,
  Bot,
} from "lucide-react";

import Button from "@/components/ui/Button";
import ServiceCard from "@/components/ui/ServiceCard";

type ServicesSectionProps = {
  variant?: "home" | "services";
};

const services = [
  {
    id: "digital-marketing",
    icon: ChartNoAxesCombined,
    title: "Digital Marketing",
    description:
      "Data-driven strategies that increase visibility, attract qualified leads, and grow your business.",
    fullDescription:
      "Grow your online visibility through SEO, paid advertising, targeted campaigns, and data-driven marketing strategies.",
  },
  {
    id: "social-media-management",
    icon: Megaphone,
    title: "Social Media Management",
    description:
      "Strategic content, creative campaigns, and social media management that build engagement and strengthen your brand.",
    fullDescription:
      "Build your brand through content creation, video editing, social media management, paid campaigns, and audience engagement.",
  },
  {
    id: "web-development",
    icon: CodeXml,
    title: "Web Development",
    description:
      "Modern, responsive websites designed for performance, seamless user experiences, and business growth.",
    fullDescription:
      "Responsive website design, development, maintenance, and optimization focused on performance, usability, and conversions.",
  },
  {
    id: "ai-business-automation",
    icon: Workflow,
    title: "AI & Business Automation",
    description:
      "Intelligent automation solutions that streamline workflows, reduce manual tasks, and improve business efficiency.",
    fullDescription:
      "Streamline operations with AI-powered workflows, CRM integrations, automated follow-ups, and intelligent business solutions.",
  },
  {
    id: "ui-ux-design",
    icon: PenTool,
    title: "UI/UX Design",
    description:
      "Thoughtfully designed digital experiences that combine visual excellence, intuitive usability, and user-centered design.",
    fullDescription:
      "User-centered interface design, wireframing, interactive prototyping, and responsive digital experiences.",
  },
  {
    id: "ai-lead-capture",
    icon: Bot,
    title: "AI Lead Capture",
    description:
      "Intelligent AI chatbots that engage visitors, capture and qualify leads, and integrate seamlessly with your business systems.",
    fullDescription:
      "Intelligent AI chatbots that engage visitors, qualify prospects, capture contact information, and connect with your CRM.",
  },
];

export default function ServicesSection({
  variant = "home",
}: ServicesSectionProps) {
  const isServicesPage = variant === "services";

  return (
    <section className="lv-section" id="services">
      <div className="lv-container lv-section-stack">

        {/* Section Heading */}

        <div className="lv-section-heading">

          <p className="lv-eyebrow">
            {isServicesPage ? "Our Expertise" : "What We Do"}
          </p>

          <h2 className="lv-section-title">
            <span>
              {isServicesPage
                ? "Six core services."
                : "Intelligent solutions."}
            </span>
            <span>
              {isServicesPage
                ? "One connected strategy."
                : "Real business impact."}
            </span>
          </h2>

          <p className="lv-body">
            {isServicesPage
              ? "Comprehensive digital solutions tailored to your business, goals, and growth opportunities."
              : "Everything your business needs to evolve in the digital world."}
          </p>

        </div>

        {/* Services Grid */}

        <div className="lv-card-grid lv-services-grid">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              id={isServicesPage ? service.id : undefined}
              icon={service.icon}
              title={service.title}
              description={
                isServicesPage
                  ? service.fullDescription
                  : service.description
              }
              href={
                isServicesPage
                  ? `/contact?service=${service.id}#project-inquiry`
                  : `/services#${service.id}`
              }
              actionLabel={
                isServicesPage ? "Get Started" : "Learn More"
              }
            />
          ))}
        </div>

        {/* Section Action — Homepage Only */}

        {!isServicesPage && (
          <div className="lv-section-actions">
            <Button
              variant="secondary"
              href="/services"
              showIcon
            >
              View All Services
            </Button>
          </div>
        )}

      </div>
    </section>
  );
}

