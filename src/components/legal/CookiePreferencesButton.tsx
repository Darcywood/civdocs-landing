'use client';

import { openCookieBanner } from '@/lib/cookieConsent';

export default function CookiePreferencesButton({
  className,
}: {
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => openCookieBanner()}
      className={className}
    >
      Cookie preferences
    </button>
  );
}
