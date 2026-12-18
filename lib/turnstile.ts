import "server-only";

const TEST_SECRET_KEY =
  "1x0000000000000000000000000000000AA";

const allowedHostnames = [
  "leadvero.net",
  "www.leadvero.net",
];

type TurnstileResponse = {
  success: boolean;
  hostname?: string;
  action?: string;
};

export async function verifyTurnstile(
  token: unknown
): Promise<boolean> {
  if (
    typeof token !== "string" ||
    !token ||
    token.length > 2048
  ) {
    return false;
  }

  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    return false;
  }

  const isTestKey = secret === TEST_SECRET_KEY;

  if (
    isTestKey &&
    process.env.NODE_ENV !== "development"
  ) {
    return false;
  }

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          secret,
          response: token,
        }),
        signal: AbortSignal.timeout(10000),
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return false;
    }

    const result: TurnstileResponse =
      await response.json();

    if (result.success !== true) {
      return false;
    }

    if (isTestKey) {
      return process.env.NODE_ENV === "development";
    }

    return (
      result.action === "contact_inquiry" &&
      typeof result.hostname === "string" &&
      allowedHostnames.includes(result.hostname)
    );
  } catch {
    return false;
  }
}

