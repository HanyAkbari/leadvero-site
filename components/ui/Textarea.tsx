"use client";

import { useId } from "react";
import type { ComponentPropsWithoutRef } from "react";

type TextareaProps = ComponentPropsWithoutRef<"textarea"> & {
  label: string;
  error?: string;
};

export default function Textarea({
  label,
  error,
  id,
  className = "",
  disabled = false,
  "aria-describedby": describedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const errorId = `${textareaId}-error`;

  const descriptionIds = [
    describedBy,
    error ? errorId : undefined,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={`lv-field ${
        disabled ? "lv-field--disabled" : ""
      }`}
    >
      <label
        htmlFor={textareaId}
        className="lv-field-label"
      >
        {label}
      </label>

      <textarea
        {...props}
        id={textareaId}
        disabled={disabled}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={descriptionIds || undefined}
        className={`lv-input lv-textarea ${
          error ? "lv-input--error" : ""
        } ${className}`}
      />

      {error && (
        <p
          id={errorId}
          className="lv-field-error"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}