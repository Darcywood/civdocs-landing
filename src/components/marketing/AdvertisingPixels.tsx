'use client';

import { useEffect } from 'react';
import { loadAdvertisingTags } from '@/lib/advertisingTags';
import {
  COOKIE_CONSENT_EVENT,
  hasAdvertisingConsent,
} from '@/lib/cookieConsent';

/**
 * Loads Meta Pixel and Google Ads only when the visitor has accepted all cookies.
 */
export default function AdvertisingPixels() {
  useEffect(() => {
    const sync = () => {
      if (hasAdvertisingConsent()) {
        loadAdvertisingTags();
      }
    };

    sync();
    window.addEventListener(COOKIE_CONSENT_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(COOKIE_CONSENT_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return null;
}
