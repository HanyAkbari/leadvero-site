import Image from "next/image";
import { Target, Layers, BrainCircuit } from "lucide-react";
import Button from "@/components/ui/Button";

type AboutSectionProps = {
  variant?: "home" | "about";
};

const features = [
  {
    icon: Target,
    title: "Strategy-driven approach",
  },
  {
    icon: Layers,
    title: "Design meets technology",
  },
  {
    icon: BrainCircuit,
    title: "Intelligent innovation",
  },
];

export default function AboutSection({
  variant = "home",
}: AboutSectionProps) {
  const isAboutPage = variant === "about";

  return (
    <section
      className="lv-section"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="lv-container lv-about-grid">

        {/* About Artwork */}

        <div className="lv-about-image">
          <Image
            src="/images/about/about-leadvero.webp"
            alt="LeadVero combining creativity, artificial intelligence, and web development"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="lv-about-artwork"
          />
        </div>

        {/* About Content */}

        <div className="lv-about-content">

          <p className="lv-eyebrow">
            Who We Are
          </p>

          <h2
            className="lv-section-title"
            id="about-heading"
          >
            <span>
              {isAboutPage
                ? "Your digital partner."
                : "Beyond digital."}
            </span>

            <span>
              {isAboutPage
                ? "Built for the future."
                : "Built with purpose."}
            </span>
          </h2>

          <p className="lv-body">
            {isAboutPage
              ? "LeadVero is a digital solutions company focused on helping businesses strengthen their online presence, streamline operations, and unlock new growth opportunities. Our approach connects digital marketing, creative design, web development, and intelligent automation into one cohesive strategy."
              : "We bring creativity, technology, and intelligence together to help businesses move forward with confidence. Our approach combines strategic thinking, purposeful design, and intelligent automation to create meaningful digital experiences."}
          </p>

          {/* About Features */}

          <ul className="lv-about-features">
            {features.map(({ icon: Icon, title }) => (
              <li
                className="lv-about-feature"
                key={title}
              >
                <div className="lv-about-feature-icon">
                  <Icon size={24} aria-hidden="true" />
                </div>

                <span>{title}</span>
              </li>
            ))}
          </ul>

          {/* Section Action */}

          <div className="lv-about-action">
            <Button
              variant="secondary"
              href={
                isAboutPage
                  ? "/contact#project-inquiry"
                  : "/about"
              }
              showIcon
            >
              {isAboutPage ? "Contact Us" : "About LeadVero"}
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
}

