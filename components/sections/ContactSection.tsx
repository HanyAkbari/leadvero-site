import { Target, Layers, BrainCircuit } from "lucide-react";
import ContactForm from "@/components/sections/ContactForm";

const features = [
  {
    icon: Target,
    title: "Personalized consultation",
  },
  {
    icon: Layers,
    title: "Tailored digital solutions",
  },
  {
    icon: BrainCircuit,
    title: "Business-focused strategy",
  },
];

export default function ContactSection() {
  return (
    <section
      className="lv-section"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="lv-container lv-contact-grid">

        {/* Contact Information */}

        <div className="lv-contact-content">

          <p className="lv-eyebrow">
            Start A Project
          </p>

          <h2
            className="lv-section-title"
            id="contact-heading"
          >
            <span>Tell us about</span>
            <span>your project.</span>
          </h2>

          <p className="lv-body">
            Share your goals and requirements, and
            we&apos;ll explore the right solutions
            for your business.
          </p>

          {/* Contact Features */}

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

        </div>

        {/* Project Inquiry Form */}

        <ContactForm />

      </div>
    </section>
  );
}

