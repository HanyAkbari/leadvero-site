import Image from "next/image";
import Link from "next/link";
import {
  FiInstagram as Instagram,
  FiLinkedin as Linkedin,
  FiFacebook as Facebook,
  FiYoutube as Youtube,
} from "react-icons/fi";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  {
    label: "Digital Marketing",
    href: "/services#digital-marketing",
  },
  {
    label: "Social Media Management",
    href: "/services#social-media-management",
  },
  {
    label: "Web Development",
    href: "/services#web-development",
  },
  {
    label: "AI & Business Automation",
    href: "/services#ai-business-automation",
  },
  {
    label: "UI/UX Design",
    href: "/services#ui-ux-design",
  },
  {
    label: "AI Lead Capture",
    href: "/services#ai-lead-capture",
  },
];

const socialPlatforms = [
  { name: "Instagram", icon: Instagram },
  { name: "LinkedIn", icon: Linkedin },
  { name: "Facebook", icon: Facebook },
  { name: "YouTube", icon: Youtube },
] as const;

interface FooterProps {
  socialLinks?: Partial<
    Record<(typeof socialPlatforms)[number]["name"], string>
  >;
}

export default function Footer({
  socialLinks = {},
}: FooterProps) {
  return (
    <footer className="lv-footer">
      <div className="lv-footer-inner">

        {/* Main Content */}

        <div className="lv-footer-grid">

          {/* Brand Column */}

          <div className="lv-footer-brand">
            <Link href="/" className="lv-footer-logo">
              <Image
                src="/logos/leadvero-horizontal.webp"
                alt="LeadVero"
                width={144}
                height={48}
              />
            </Link>

            <p className="lv-footer-description">
              Empowering businesses through digital marketing,
              innovative web solutions, and intelligent AI
              automation.
            </p>
          </div>

          {/* Navigation Column */}

          <nav
            className="lv-footer-column"
            aria-label="Footer navigation"
          >
            <h2 className="lv-footer-heading">
              Navigation
            </h2>

            <ul className="lv-footer-links">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services Column */}

          <nav
            className="lv-footer-column"
            aria-label="Footer services"
          >
            <h2 className="lv-footer-heading">
              Services
            </h2>

            <ul className="lv-footer-links">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect Column */}

          <div className="lv-footer-column">
            <h2 className="lv-footer-heading">
              Connect
            </h2>

            <Link
              href="/contact#project-inquiry"
              className="lv-footer-link"
            >
              Contact Us
            </Link>

            <div className="lv-footer-socials">
              {socialPlatforms.map(
                ({ name, icon: Icon }) => {
                  const href = socialLinks[name];

                  return href ? (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`LeadVero on ${name}`}
                      className="lv-footer-social"
                    >
                      <Icon size={24} aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      key={name}
                      className="lv-footer-social lv-footer-social--disabled"
                      title={`${name} — Coming soon`}
                      aria-hidden="true"
                    >
                      <Icon size={24} />
                    </span>
                  );
                }
              )}
            </div>
          </div>

        </div>

        {/* Divider */}

        <div className="lv-footer-divider" />

        {/* Bottom Bar */}

        <div className="lv-footer-bottom">
          <p className="lv-footer-copyright">
            © {new Date().getFullYear()} LeadVero. All rights
            reserved.
          </p>

          <nav
            className="lv-footer-legal"
            aria-label="Legal navigation"
          >
            <Link href="/privacy-policy">
              Privacy Policy
            </Link>

            <Link href="/terms-of-service">
              Terms of Service
            </Link>
          </nav>
        </div>

      </div>
    </footer>
  );
}

