'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const STORAGE_KEY = 'civdocs-cookie-notice-dismissed';

export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) !== '1') {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const dismiss = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[180] border-t border-orange-100 bg-white/95 px-4 py-4 shadow-[0_-8px_24px_rgba(28,25,23,0.08)] backdrop-blur-sm sm:px-6"
      role="dialog"
      aria-label="Cookie and analytics notice"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-gray-700">
          CivDocs uses analytics and advertising cookies, including Meta Pixel and Google Ads, to
          measure visits, attribute signups, and improve ads. You can control cookies in your browser,
          Google Ads Settings, and Meta Ad Preferences. Read our{' '}
          <Link href="/privacy" className="font-medium text-[#FF8C32] hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
        <button
          type="button"
          onClick={dismiss}
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#FF8C32] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E67E22]"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
