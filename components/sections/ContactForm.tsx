"use client";

import { Suspense, useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useSearchParams } from "next/navigation";

import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import Turnstile from "@/components/ui/Turnstile";

import { serviceOptions } from "@/lib/contact";

function ContactFormContent() {
  const searchParams = useSearchParams();
  const requestedService = searchParams.get("service") ?? "";

  const selectedService = serviceOptions.some(
    (option) => option.value === requestedService
  )
    ? requestedService
    : "";

  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [turnstileToken, setTurnstileToken] = useState("");
  const [verificationAttempt, setVerificationAttempt] =
    useState(0);

  useEffect(() => {
    if (window.location.hash !== "#project-inquiry") {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      document
        .getElementById("project-inquiry")
        ?.scrollIntoView({
          behavior: "auto",
          block: "start",
        });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [selectedService]);

  function resetVerification() {
    setTurnstileToken("");
    setVerificationAttempt((previous) => previous + 1);
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (isSubmitting) return;

    if (!turnstileToken) {
      setMessage(
        "Please complete the security verification."
      );
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    const inquiry = {
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      company: formData.get("company"),
      phone: formData.get("phone"),
      service: formData.get("service"),
      projectDetails: formData.get("projectDetails"),
      turnstileToken,
    };

    setIsSubmitting(true);
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(inquiry),
      });

      const result = await response.json();

      if (!response.ok || result.success !== true) {
        setMessage(
          typeof result.error === "string"
            ? result.error
            : "Unable to submit your inquiry. Please try again."
        );

        resetVerification();
        setIsSubmitting(false);
        return;
      }

      window.location.replace("/contact/thank-you");

    } catch {
      setMessage(
        "Something went wrong. Please try again."
      );

      resetVerification();
      setIsSubmitting(false);
    }
  }

  return (
    <form
      className="lv-contact-form"
      aria-labelledby="inquiry-heading"
      aria-busy={isSubmitting}
      method="post"
      onSubmit={handleSubmit}
    >
      <h3
        className="lv-card-title"
        id="inquiry-heading"
      >
        Project Inquiry
      </h3>

      <Input
        label="Full Name *"
        name="fullName"
        type="text"
        placeholder="Enter your full name"
        autoComplete="name"
        maxLength={100}
        disabled={isSubmitting}
        required
      />

      <Input
        label="Email Address *"
        name="email"
        type="email"
        placeholder="Enter your email address"
        autoComplete="email"
        maxLength={254}
        disabled={isSubmitting}
        required
      />

      <Input
        label="Company Name"
        name="company"
        type="text"
        placeholder="Enter your company name"
        autoComplete="organization"
        maxLength={150}
        disabled={isSubmitting}
      />

      <Input
        label="Phone Number"
        name="phone"
        type="tel"
        placeholder="Enter your phone number"
        autoComplete="tel"
        maxLength={30}
        disabled={isSubmitting}
      />

      <Select
        key={selectedService}
        label="Service Interested In *"
        name="service"
        placeholder="Select a service"
        options={serviceOptions}
        defaultValue={selectedService}
        disabled={isSubmitting}
        required
      />

      <Textarea
        label="Project Details *"
        name="projectDetails"
        placeholder="Tell us about your project..."
        rows={6}
        maxLength={5000}
        disabled={isSubmitting}
        required
      />

      <p className="lv-contact-required">
        * Required fields
      </p>

      {/* Security Verification */}

      <Turnstile
        key={verificationAttempt}
        onTokenChange={setTurnstileToken}
      />

      <Button
        variant="primary"
        type="submit"
        fullWidth
        showIcon={!isSubmitting}
        disabled={isSubmitting || !turnstileToken}
      >
        {isSubmitting ? "Submitting..." : "Submit Inquiry"}
      </Button>

      {message && (
        <p
          className="lv-contact-status"
          role="status"
        >
          {message}
        </p>
      )}
    </form>
  );
}

export default function ContactForm() {
  return (
    <div
      id="project-inquiry"
      className="min-w-0 scroll-mt-28"
    >
      <Suspense
        fallback={
          <div
            className="lv-contact-form"
            role="status"
          >
            Loading inquiry form...
          </div>
        }
      >
        <ContactFormContent />
      </Suspense>
    </div>
  );
}

