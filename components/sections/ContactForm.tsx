"use client";

import { Suspense, useState } from "react";
import type { FormEvent } from "react";
import { useSearchParams } from "next/navigation";

import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";

const serviceOptions = [
  {
    value: "digital-marketing",
    label: "Digital Marketing",
  },
  {
    value: "social-media-management",
    label: "Social Media Management",
  },
  {
    value: "web-development",
    label: "Web Development",
  },
  {
    value: "ai-business-automation",
    label: "AI & Business Automation",
  },
  {
    value: "ui-ux-design",
    label: "UI/UX Design",
  },
  {
    value: "ai-lead-capture",
    label: "AI Lead Capture",
  },
];

function ContactFormContent() {
  const searchParams = useSearchParams();
  const requestedService = searchParams.get("service") ?? "";

  const selectedService = serviceOptions.some(
    (option) => option.value === requestedService
  )
    ? requestedService
    : "";

  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage(
      "Email submission is not connected yet."
    );
  }

  return (
    <form
      className="lv-contact-form"
      aria-labelledby="inquiry-heading"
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
        required
      />

      <Input
        label="Email Address *"
        name="email"
        type="email"
        placeholder="Enter your email address"
        autoComplete="email"
        maxLength={254}
        required
      />

      <Input
        label="Company Name"
        name="company"
        type="text"
        placeholder="Enter your company name"
        autoComplete="organization"
        maxLength={150}
      />

      <Input
        label="Phone Number"
        name="phone"
        type="tel"
        placeholder="Enter your phone number"
        autoComplete="tel"
        maxLength={30}
      />

      <Select
        key={selectedService}
        label="Service Interested In *"
        name="service"
        placeholder="Select a service"
        options={serviceOptions}
        defaultValue={selectedService}
        required
      />

      <Textarea
        label="Project Details *"
        name="projectDetails"
        placeholder="Tell us about your project..."
        rows={6}
        maxLength={5000}
        required
      />

      <p className="lv-contact-required">
        * Required fields
      </p>

      <Button
        variant="primary"
        type="submit"
        fullWidth
        showIcon
      >
        Submit Inquiry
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
    <Suspense
      fallback={
        <div className="lv-contact-form" role="status">
          Loading inquiry form...
        </div>
      }
    >
      <ContactFormContent />
    </Suspense>
  );
}

