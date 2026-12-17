import type { LucideIcon } from "lucide-react";
import Button from "@/components/ui/Button";

type ServiceCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  className?: string;
};

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  href,
  className = "",
}: ServiceCardProps) {
  return (
    <article className={`lv-service-card ${className}`}>

      <div className="lv-service-card-content">

        <div className="lv-card-icon">
          <Icon size={24} aria-hidden="true" />
        </div>

        <div className="lv-service-card-text">

          <h3 className="lv-card-title">
            {title}
          </h3>

          <p className="lv-card-description">
            {description}
          </p>

        </div>

      </div>

      <div className="lv-service-card-action">
        <Button variant="text" href={href}>
          Learn More
          <span className="sr-only"> about {title}</span>
        </Button>
      </div>

    </article>
  );
}