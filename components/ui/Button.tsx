import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "text";
  href?: string;
  showIcon?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  className?: string;
};

export default function Button({
  children,
  variant = "primary",
  href,
  showIcon = true,
  fullWidth = false,
  disabled = false,
  type = "button",
  className = "",
}: ButtonProps) {
  const classes = [
    "lv-button",
    `lv-button--${variant}`,
    fullWidth ? "lv-button--full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{children}</span>
      {showIcon && (
        <ArrowUpRight size={20} aria-hidden="true" />
      )}
    </>
  );

  if (href && disabled) {
    return (
      <span className={classes} role="link" aria-disabled="true">
        {content}
      </span>
    );
  }

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
    >
      {content}
    </button>
  );
}