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

const services = [
  {
    icon: ChartNoAxesCombined,
    title: "Digital Marketing",
    description:
      "Data-driven strategies that increase visibility, attract qualified leads, and grow your business.",
    href: "/services#digital-marketing",
  },
  {
    icon: Megaphone,
    title: "Social Media Management",
    description:
      "Strategic content, creative campaigns, and social media management that build engagement and strengthen your brand.",
    href: "/services#social-media-management",
  },
  {
    icon: CodeXml,
    title: "Web Development",
    description:
      "Modern, responsive websites designed for performance, seamless user experiences, and business growth.",
    href: "/services#web-development",
  },
  {
    icon: Workflow,
    title: "AI & Business Automation",
    description:
      "Intelligent automation solutions that streamline workflows, reduce manual tasks, and improve business efficiency.",
    href: "/services#ai-business-automation",
  },
  {
    icon: PenTool,
    title: "UI/UX Design",
    description:
      "Thoughtfully designed digital experiences that combine visual excellence, intuitive usability, and user-centered design.",
    href: "/services#ui-ux-design",
  },
  {
    icon: Bot,
    title: "AI Lead Capture",
    description:
      "Intelligent AI chatbots that engage visitors, capture and qualify leads, and integrate seamlessly with your business systems.",
    href: "/services#ai-lead-capture",
  },
];

export default function ServicesSection() {
  return (
    <section
      className="lv-section"
      id="services"
    >
      <div className="lv-container lv-section-stack">

        {/* Section Heading */}

        <div className="lv-section-heading">
          <p className="lv-eyebrow">
            What We Do
          </p>

          <h2 className="lv-section-title">
            <span>Intelligent solutions.</span>
            <span>Real business impact.</span>
          </h2>

          <p className="lv-body">
            Everything your business needs to evolve
            in the digital world.
          </p>
        </div>

        {/* Services Grid */}

        <div className="lv-card-grid lv-services-grid">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              href={service.href}
            />
          ))}
        </div>

        {/* Section Action */}

        <div className="lv-section-actions">
          <Button
            variant="secondary"
            href="/services"
            showIcon
          >
            View All Services
          </Button>
        </div>

      </div>
    </section>
  );
}

