"use client";

import { useId } from "react";
import { ChevronDown } from "lucide-react";
import type { ComponentPropsWithoutRef } from "react";

type SelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

type SelectProps = Omit<
  ComponentPropsWithoutRef<"select">,
  "children" | "multiple" | "size"
> & {
  label: string;
  placeholder?: string;
  options: SelectOption[];
  error?: string;
};

export default function Select({
  label,
  placeholder = "Select an option",
  options,
  error,
  id,
  className = "",
  disabled = false,
  defaultValue,
  value,
  "aria-describedby": describedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const errorId = `${selectId}-error`;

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
        htmlFor={selectId}
        className="lv-field-label"
      >
        {label}
      </label>

      <div className="lv-select-wrapper">
        <select
          {...props}
          id={selectId}
          disabled={disabled}
          value={value}
          defaultValue={
            value === undefined
              ? defaultValue ?? ""
              : undefined
          }
          aria-invalid={error ? true : ariaInvalid}
          aria-describedby={descriptionIds || undefined}
          className={`lv-input lv-select ${
            error ? "lv-input--error" : ""
          } ${className}`}
        >
          <option value="" disabled>
            {placeholder}
          </option>

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={20}
          className="lv-select-icon"
          aria-hidden="true"
        />
      </div>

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