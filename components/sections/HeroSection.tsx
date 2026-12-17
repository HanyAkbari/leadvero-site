import Button from "@/components/ui/Button";

interface HeroAction {
  label: string;
  href: string;
  showIcon?: boolean;
}

interface HeroSectionProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  description: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
}

export default function HeroSection({
  eyebrow,
  title,
  subtitle,
  description,
  primaryAction,
  secondaryAction,
}: HeroSectionProps) {
  return (
    <section className="lv-hero">
      <div className="lv-hero-inner">

        {/* Eyebrow */}

        <p className="lv-eyebrow">
          {eyebrow}
        </p>

        {/* Main Heading */}

        <h1 className="lv-hero-title">
          <span>{title}</span>

          {subtitle && (
            <span>{subtitle}</span>
          )}
        </h1>

        {/* Description */}

        <p className="lv-hero-description">
          {description}
        </p>

        {/* Call to Action Buttons */}

        {(primaryAction || secondaryAction) && (
          <div className="lv-hero-actions">

            {primaryAction && (
              <Button
                variant="primary"
                href={primaryAction.href}
                showIcon={primaryAction.showIcon ?? true}
              >
                {primaryAction.label}
              </Button>
            )}

            {secondaryAction && (
              <Button
                variant="secondary"
                href={secondaryAction.href}
                showIcon={secondaryAction.showIcon ?? false}
              >
                {secondaryAction.label}
              </Button>
            )}

          </div>
        )}

      </div>
    </section>
  );
}

