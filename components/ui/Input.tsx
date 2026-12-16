"use client";

import { useId } from "react";
import type { ComponentPropsWithoutRef } from "react";

type InputProps = ComponentPropsWithoutRef<"input"> & {
  label: string;
  error?: string;
};

export default function Input({
  label,
  error,
  id,
  className = "",
  disabled = false,
  "aria-describedby": describedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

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
        htmlFor={inputId}
        className="lv-field-label"
      >
        {label}
      </label>

      <input
        {...props}
        id={inputId}
        disabled={disabled}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={descriptionIds || undefined}
        className={`lv-input ${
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