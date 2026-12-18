import { serviceOptions } from "@/lib/contact";

export type ContactInquiry = {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  projectDetails: string;
};

type ValidationResult =
  | { success: true; data: ContactInquiry }
  | { success: false; error: string };

function isValidEmail(email: string): boolean {
  if (!email || email.length > 254) {
    return false;
  }

  const parts = email.split("@");

  if (parts.length !== 2) {
    return false;
  }

  const [local, domain] = parts;

  if (!local || local.length > 64 || !domain) {
    return false;
  }

  const localPattern =
    /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/;

  if (
    !localPattern.test(local) ||
    local.startsWith(".") ||
    local.endsWith(".") ||
    local.includes("..")
  ) {
    return false;
  }

  const domainParts = domain.split(".");

  const domainPattern =
    /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/;

  return (
    domainParts.length >= 2 &&
    domainParts.every((part) => domainPattern.test(part))
  );
}

export function validateContactInquiry(
  input: unknown
): ValidationResult {
  if (
    typeof input !== "object" ||
    input === null ||
    Array.isArray(input)
  ) {
    return {
      success: false,
      error: "Invalid inquiry data.",
    };
  }

  const body = input as Record<string, unknown>;

  const fields = [
    "fullName",
    "email",
    "company",
    "phone",
    "service",
    "projectDetails",
  ];

  for (const field of fields) {
    if (
      body[field] !== undefined &&
      typeof body[field] !== "string"
    ) {
      return {
        success: false,
        error: "Invalid inquiry data.",
      };
    }
  }

  function readField(name: string): string {
    return typeof body[name] === "string"
      ? body[name].trim()
      : "";
  }

  const fullName = readField("fullName");
  const email = readField("email");
  const company = readField("company");
  const phone = readField("phone");
  const service = readField("service");
  const projectDetails = readField("projectDetails");

  if (!fullName || fullName.length > 100) {
    return {
      success: false,
      error: "Please enter a valid full name.",
    };
  }

  if (!isValidEmail(email)) {
    return {
      success: false,
      error: "Please enter a valid email address.",
    };
  }

  if (company.length > 150) {
    return {
      success: false,
      error: "Company name is too long.",
    };
  }

  if (phone.length > 30) {
    return {
      success: false,
      error: "Phone number is too long.",
    };
  }

  const validService = serviceOptions.some(
    (option) => option.value === service
  );

  if (!validService) {
    return {
      success: false,
      error: "Please select a valid service.",
    };
  }

  if (!projectDetails || projectDetails.length > 5000) {
    return {
      success: false,
      error: "Please enter valid project details.",
    };
  }

  return {
    success: true,
    data: {
      fullName,
      email,
      company,
      phone,
      service,
      projectDetails,
    },
  };
}

