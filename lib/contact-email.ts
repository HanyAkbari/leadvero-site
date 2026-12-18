import "server-only";

import { serviceOptions } from "@/lib/contact";
import type { ContactInquiry } from "@/lib/contact-validation";

export async function sendContactEmail(
  inquiry: ContactInquiry
): Promise<string> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !fromEmail || !toEmail) {
    throw new Error("Email delivery is not configured.");
  }

  const serviceName =
    serviceOptions.find(
      (option) => option.value === inquiry.service
    )?.label ?? inquiry.service;

  const emailBody = [
    "NEW LEADVERO PROJECT INQUIRY",
    "",
    `Full Name: ${inquiry.fullName}`,
    `Email Address: ${inquiry.email}`,
    `Company Name: ${inquiry.company || "Not provided"}`,
    `Phone Number: ${inquiry.phone || "Not provided"}`,
    `Service: ${serviceName}`,
    "",
    "PROJECT DETAILS",
    "",
    inquiry.projectDetails,
    "",
    "Submitted through the LeadVero website.",
  ].join("\n");

  const response = await fetch(
    "https://api.resend.com/emails",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `LeadVero Website <${fromEmail}>`,
        to: [toEmail],
        subject: `New LeadVero Inquiry - ${serviceName}`,
        reply_to: inquiry.email,
        text: emailBody,
      }),
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
      `Email delivery request failed (${response.status}).`
    );
  }

  const result = await response.json();

  if (typeof result.id !== "string" || !result.id) {
    throw new Error(
      "Email delivery was not confirmed by the provider."
    );
  }

  return result.id;
}

