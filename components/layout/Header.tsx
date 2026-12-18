"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Button from "@/components/ui/Button";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <HeaderContent
      key={pathname}
      pathname={pathname}
    />
  );
}

function HeaderContent({
  pathname,
}: {
  pathname: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) =>
    pathname === href ||
    (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <header
      className="lv-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
    >
      <div className="lv-header-inner">

        {/* Logo */}

        <Link
          href="/"
          className="lv-header-logo"
          aria-label="LeadVero Home"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/logos/leadvero-horizontal.webp"
            alt="LeadVero"
            width={144}
            height={48}
            priority
          />
        </Link>

        {/* Desktop Navigation */}

        <nav
          className="lv-desktop-nav"
          aria-label="Main navigation"
        >
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={
                isActive(link.href) ? "page" : undefined
              }
              className={`lv-nav-link ${
                isActive(link.href)
                  ? "lv-nav-link--active"
                  : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Header Actions */}

        <div className="lv-header-actions">

          <div className="lv-header-cta">
            <Button href="/contact#project-inquiry">
              Get Started
            </Button>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="lv-menu-button"
            aria-label={
              menuOpen ? "Close menu" : "Open menu"
            }
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <X size={24} aria-hidden="true" />
            ) : (
              <Menu size={24} aria-hidden="true" />
            )}
          </button>

        </div>

      </div>

      {/* Tablet and Mobile Dropdown */}

      <nav
        id={menuId}
        className="lv-header-dropdown"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
        onClick={(event) => {
          if (
            event.target instanceof Element &&
            event.target.closest("a")
          ) {
            setMenuOpen(false);
          }
        }}
      >
        {navigationLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={
              isActive(link.href) ? "page" : undefined
            }
            className={`lv-nav-link ${
              isActive(link.href)
                ? "lv-nav-link--active"
                : ""
            }`}
          >
            {link.label}
          </Link>
        ))}

        <div className="lv-mobile-menu-cta">
          <Button
            href="/contact#project-inquiry"
            fullWidth
          >
            Get Started
          </Button>
        </div>

      </nav>

    </header>
  );
}

