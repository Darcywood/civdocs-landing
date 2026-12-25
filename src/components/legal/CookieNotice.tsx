'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { loadAdvertisingTags } from '@/lib/advertisingTags';
import {
  COOKIE_BANNER_OPEN_EVENT,
  readCookieConsent,
  setCookieConsent,
  type CookieConsentValue,
} from '@/lib/cookieConsent';

export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (readCookieConsent() === null) {
      setVisible(true);
    }

    const openBanner = () => setVisible(true);
    window.addEventListener(COOKIE_BANNER_OPEN_EVENT, openBanner);
    return () => window.removeEventListener(COOKIE_BANNER_OPEN_EVENT, openBanner);
  }, []);

  const saveChoice = (value: CookieConsentValue) => {
    const previous = readCookieConsent();
    setCookieConsent(value);
    setVisible(false);

    if (value === 'all') {
      loadAdvertisingTags();
      return;
    }

    if (previous === 'all') {
      window.location.reload();
    }
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[180] border-t border-orange-100 bg-white/95 px-4 py-4 shadow-[0_-8px_24px_rgba(28,25,23,0.08)] backdrop-blur-sm sm:px-6"
      role="dialog"
      aria-label="Cookie and analytics notice"
    >
      <button
        type="button"
        onClick={() => saveChoice('necessary')}
        aria-label="Close cookie banner"
        className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full text-xl leading-none text-gray-500 transition-colors hover:bg-orange-50 hover:text-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8C32] sm:right-4"
      >
        <span aria-hidden="true">×</span>
      </button>
      <div className="relative mx-auto flex max-w-5xl flex-col gap-3 pr-8 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:pr-10">
        <p className="text-sm leading-relaxed text-gray-700">
          CivDocs uses analytics and advertising cookies, including Meta Pixel and Google Ads, to
          measure visits, attribute signups, and improve ads. Choose Accept all to allow these
          cookies, or Accept necessary to keep them off. You can control cookies in your browser,
          Google Ads Settings, and Meta Ad Preferences. Read our{' '}
          <Link href="/privacy" className="font-medium text-[#FF8C32] hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => saveChoice('all')}
            className="inline-flex items-center justify-center rounded-full bg-[#FF8C32] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E67E22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8C32] focus-visible:ring-offset-2"
          >
            Accept all
          </button>
          <button
            type="button"
            onClick={() => saveChoice('necessary')}
            className="inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-800 transition-colors hover:border-gray-400 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8C32] focus-visible:ring-offset-2"
          >
            Accept necessary
          </button>
        </div>
      </div>
    </div>
  );
}
