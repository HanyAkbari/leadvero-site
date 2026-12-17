import Image from "next/image";
import { Target, Layers, BrainCircuit } from "lucide-react";
import Button from "@/components/ui/Button";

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

export default function AboutSection() {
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
            <span>Beyond digital.</span>
            <span>Built with purpose.</span>
          </h2>

          <p className="lv-body">
            We bring creativity, technology, and intelligence
            together to help businesses move forward with
            confidence. Our approach combines strategic
            thinking, purposeful design, and intelligent
            automation to create meaningful digital experiences.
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
              href="/about"
              showIcon
            >
              About LeadVero
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
}

