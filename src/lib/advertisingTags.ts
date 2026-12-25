import { hasAdvertisingConsent } from '@/lib/cookieConsent';

export const META_PIXEL_ID = '838965695621381';
export const GOOGLE_ADS_ID = 'AW-18162388889';

const META_SCRIPT_SRC = 'https://connect.facebook.net/en_US/fbevents.js';
const GOOGLE_SCRIPT_SRC = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`;

type FbqFn = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  loaded?: boolean;
  version?: string;
  push?: FbqFn;
};

type AdvertisingWindow = Window & {
  fbq?: FbqFn;
  _fbq?: FbqFn;
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
};

let advertisingTagsLoaded = false;

function advertisingWindow(): AdvertisingWindow | null {
  if (typeof window === 'undefined') return null;
  return window as AdvertisingWindow;
}

function loadMetaPixel(win: AdvertisingWindow): void {
  if (typeof win.fbq !== 'function') {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) {
        fbq.callMethod(...args);
      } else {
        fbq.queue?.push(args);
      }
    } as FbqFn;
    win.fbq = fbq;
    if (!win._fbq) win._fbq = fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];

    const script = document.createElement('script');
    script.async = true;
    script.src = META_SCRIPT_SRC;
    const firstScript = document.getElementsByTagName('script')[0];
    firstScript?.parentNode?.insertBefore(script, firstScript);
  }

  win.fbq?.('init', META_PIXEL_ID);
  win.fbq?.('track', 'PageView');
}

function loadGoogleAds(win: AdvertisingWindow): void {
  win.dataLayer = win.dataLayer || [];
  if (typeof win.gtag !== 'function') {
    win.gtag = (...args: unknown[]) => {
      win.dataLayer?.push(args);
    };
  }

  if (!document.querySelector(`script[src="${GOOGLE_SCRIPT_SRC}"]`)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = GOOGLE_SCRIPT_SRC;
    document.head.appendChild(script);
  }

  win.gtag('js', new Date());
  win.gtag('config', GOOGLE_ADS_ID);
}

/**
 * Load Meta Pixel and Google Ads only after the visitor has accepted advertising cookies.
 * Safe to call more than once. Does nothing when consent is missing or necessary-only.
 */
export function loadAdvertisingTags(): void {
  const win = advertisingWindow();
  if (!win || !hasAdvertisingConsent()) return;
  if (advertisingTagsLoaded) return;
  advertisingTagsLoaded = true;

  try {
    loadMetaPixel(win);
    loadGoogleAds(win);
  } catch {
    advertisingTagsLoaded = false;
  }
}
