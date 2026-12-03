import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { ANALYTICS_DOMAIN, usePrivacyPreferences } from "@/lib/privacy-preferences";

const Analytics = () => {
  const { pathname } = useLocation();
  const { choices } = usePrivacyPreferences();
  const previousUrl = useRef<string>();

  useEffect(() => {
    if (!ANALYTICS_DOMAIN || !choices.analytics) {
      previousUrl.current = undefined;
      return;
    }

    const url = `${window.location.origin}${pathname}`;
    // Avoid sending repeat effects and strip query strings and fragments from analytics.
    if (previousUrl.current === url) return;
    const referrer = previousUrl.current ?? document.referrer;
    previousUrl.current = url;

    void fetch("https://plausible.io/api/event", {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      credentials: "omit",
      keepalive: true,
      body: JSON.stringify({
        name: "pageview",
        domain: ANALYTICS_DOMAIN,
        url,
        referrer: referrer ? new URL(referrer).origin : undefined,
      }),
    }).catch(() => {
      // Analytics availability must not affect the website.
    });
  }, [choices.analytics, pathname]);

  return null;
};

export default Analytics;
