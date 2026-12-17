import type { LucideIcon } from "lucide-react";

type ProcessCardProps = {
  icon: LucideIcon;
  step: number;
  title: string;
  description: string;
  className?: string;
};

export default function ProcessCard({
  icon: Icon,
  step,
  title,
  description,
  className = "",
}: ProcessCardProps) {
  return (
    <article className={`lv-process-card ${className}`}>

      <div className="lv-process-card-header">

        <div className="lv-card-icon">
          <Icon size={24} aria-hidden="true" />
        </div>

        <span className="lv-process-card-number">
          {String(step).padStart(2, "0")}
        </span>

      </div>

      <div className="lv-process-card-text">

        <h3 className="lv-card-title">
          {title}
        </h3>

        <p className="lv-card-description">
          {description}
        </p>

      </div>

    </article>
  );
}
