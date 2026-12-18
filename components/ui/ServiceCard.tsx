import type { LucideIcon } from "lucide-react";
import Button from "@/components/ui/Button";

type ServiceCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  id?: string;
  actionLabel?: string;
  className?: string;
};

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  href,
  id,
  actionLabel = "Learn More",
  className = "",
}: ServiceCardProps) {
  return (
    <article
      id={id}
      className={`lv-service-card ${className}`}
    >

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
          {actionLabel}
          <span className="sr-only">
            {actionLabel === "Learn More" ? " about " : " with "}
            {title}
          </span>
        </Button>
      </div>

    </article>
  );
}

