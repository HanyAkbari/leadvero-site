"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

type TurnstileProps = {
  onTokenChange: (token: string) => void;
};

type TurnstileOptions = {
  sitekey: string;
  theme: "dark";
  size: "flexible" | "compact";
  action: string;
  "response-field": boolean;
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": () => void;
};

type TurnstileAPI = {
  render: (
    container: HTMLElement,
    options: TurnstileOptions
  ) => string;
  remove: (widgetId: string) => void;
};

function getTurnstile(): TurnstileAPI | undefined {
  return (
    window as Window & {
      turnstile?: TurnstileAPI;
    }
  ).turnstile;
}

export default function Turnstile({
  onTokenChange,
}: TurnstileProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [scriptReady, setScriptReady] = useState(false);

  const [widgetSize, setWidgetSize] = useState<
    "flexible" | "compact" | null
  >(null);

  const [error, setError] = useState("");

  const siteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 0;

      setWidgetSize(
        width < 300 ? "compact" : "flexible"
      );
    });

    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const turnstile = getTurnstile();

    if (
      !siteKey ||
      !scriptReady ||
      !widgetSize ||
      !container ||
      !turnstile
    ) {
      return;
    }

    onTokenChange("");

    const widgetId = turnstile.render(container, {
      sitekey: siteKey,
      theme: "dark",
      size: widgetSize,
      action: "contact_inquiry",
      "response-field": false,

      callback: (token) => {
        setError("");
        onTokenChange(token);
      },

      "expired-callback": () => {
        onTokenChange("");
      },

      "error-callback": () => {
        onTokenChange("");
        setError(
          "Security verification is unavailable. Please try again."
        );
      },
    });

    return () => {
      turnstile.remove(widgetId);
    };
  }, [
    siteKey,
    scriptReady,
    widgetSize,
    onTokenChange,
  ]);

  return (
    <div className="w-full min-w-0">
      {siteKey && (
        <Script
          id="cloudflare-turnstile"
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={() => setScriptReady(true)}
          onError={() => {
            onTokenChange("");
            setError(
              "Unable to load security verification."
            );
          }}
        />
      )}

      <div ref={containerRef} className="w-full" />

      {!siteKey && (
        <p className="lv-field-error" role="alert">
          Security verification is not configured.
        </p>
      )}

      {error && (
        <p className="lv-field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

