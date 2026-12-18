import type { Metadata } from "next";
import { CircleCheck } from "lucide-react";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Inquiry Submitted | LeadVero",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background py-16">
      <div className="lv-container">

        <div className="mx-auto flex max-w-2xl flex-col items-center gap-8 text-center">

          {/* Confirmation Icon */}

          <CircleCheck
            size={80}
            strokeWidth={1.25}
            className="text-[var(--silver)]"
            aria-hidden="true"
          />

          {/* Confirmation Heading */}

          <div className="flex flex-col items-center gap-6">

            <p className="lv-eyebrow">
              Inquiry Submitted
            </p>

            <h1 className="lv-section-title">
              Thank you for reaching out.
            </h1>

            <p className="lv-body">
              Your project inquiry has been submitted
              successfully. We look forward to connecting
              with you and exploring your project.
            </p>

          </div>

          {/* Return to Homepage */}

          <Button
            variant="primary"
            href="/"
            showIcon
          >
            Back to Home
          </Button>

        </div>

      </div>
    </main>
  );
}

