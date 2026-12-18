import Button from "@/components/ui/Button";

type CTASectionProps = {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  buttonLabel?: string;
  buttonHref?: string;
};

export default function CTASection({
  eyebrow = "Let's Build Something",
  title = "Your vision.",
  subtitle = "Our expertise.",
  description = "Let's create something meaningful and move your business forward.",
  buttonLabel = "Start A Project",
  buttonHref = "/contact#project-inquiry",
}: CTASectionProps) {
  return (
    <section
      className="lv-section lv-cta-section"
      aria-labelledby="cta-heading"
    >
      <div className="lv-container lv-cta-content">

        {/* CTA Heading */}

        <div className="lv-section-heading">
          <p className="lv-eyebrow">
            {eyebrow}
          </p>

          <h2
            className="lv-section-title"
            id="cta-heading"
          >
            <span>{title}</span>
            <span>{subtitle}</span>
          </h2>

          <p className="lv-body">
            {description}
          </p>
        </div>

        {/* CTA Button */}

        <div className="lv-cta-action">
          <Button
            variant="primary"
            href={buttonHref}
            showIcon
          >
            {buttonLabel}
          </Button>
        </div>

      </div>
    </section>
  );
}

