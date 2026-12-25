"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { COOKIE_CONSENT_EVENT, hasAdvertisingConsent } from "@/lib/cookieConsent";
import { mergeAttributionFromCurrentUrl } from "@/lib/marketingAttribution";

/**
 * Persists first-touch / campaign params from the URL into localStorage so /api/start-trial can store them on the organisation row.
 * Pixel and gtag cookies are read only after advertising consent, and missing cookies are ignored.
 */
export default function SignupAttributionCapture() {
  const pathname = usePathname();

  useEffect(() => {
    mergeAttributionFromCurrentUrl();

    const recaptureAfterConsent = () => {
      mergeAttributionFromCurrentUrl();
      if (!hasAdvertisingConsent()) return;
      window.setTimeout(() => {
        mergeAttributionFromCurrentUrl();
      }, 1000);
    };

    window.addEventListener(COOKIE_CONSENT_EVENT, recaptureAfterConsent);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, recaptureAfterConsent);
  }, [pathname]);

  return null;
}
