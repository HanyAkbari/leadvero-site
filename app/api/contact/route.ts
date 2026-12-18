import { validateContactInquiry } from "@/lib/contact-validation";
import { verifyTurnstile } from "@/lib/turnstile";
import { sendContactEmail } from "@/lib/contact-email";

const MAX_BODY_SIZE = 64 * 1024;

export async function POST(request: Request) {
  const contentType = request.headers
    .get("content-type")
    ?.split(";")[0]
    .trim()
    .toLowerCase();

  if (contentType !== "application/json") {
    return Response.json(
      {
        success: false,
        error: "Unsupported request format.",
      },
      { status: 415 }
    );
  }

  if (!request.body) {
    return Response.json(
      {
        success: false,
        error: "Missing inquiry data.",
      },
      { status: 400 }
    );
  }

  let body: unknown;

  try {
    const reader = request.body.getReader();
    const decoder = new TextDecoder("utf-8", {
      fatal: true,
    });

    let receivedBytes = 0;
    let rawBody = "";

    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      receivedBytes += value.byteLength;

      if (receivedBytes > MAX_BODY_SIZE) {
        await reader.cancel();

        return Response.json(
          {
            success: false,
            error: "Request is too large.",
          },
          { status: 413 }
        );
      }

      rawBody += decoder.decode(value, {
        stream: true,
      });
    }

    rawBody += decoder.decode();

    body = JSON.parse(rawBody);

  } catch {
    return Response.json(
      {
        success: false,
        error: "Invalid inquiry request.",
      },
      { status: 400 }
    );
  }

  // Validate inquiry information

  const result = validateContactInquiry(body);

  if (!result.success) {
    return Response.json(
      {
        success: false,
        error: result.error,
      },
      { status: 400 }
    );
  }

  // Verify security token

  const token = (
    body as Record<string, unknown>
  ).turnstileToken;

  const verified = await verifyTurnstile(token);

  if (!verified) {
    return Response.json(
      {
        success: false,
        error:
          "Security verification failed. Please try again.",
      },
      { status: 403 }
    );
  }

  // Send inquiry email

  try {
    await sendContactEmail(result.data);

    return Response.json(
      { success: true },
      { status: 200 }
    );

  } catch {
    console.error("LeadVero inquiry email delivery failed.");

    return Response.json(
      {
        success: false,
        error:
          "Unable to send your inquiry. Please try again.",
      },
      { status: 503 }
    );
  }
}

