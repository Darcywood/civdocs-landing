export const COOKIE_CONSENT_STORAGE_KEY = 'civdocs-cookie-consent';
export const COOKIE_CONSENT_EVENT = 'civdocs-cookie-consent-change';
export const COOKIE_BANNER_OPEN_EVENT = 'civdocs-cookie-banner-open';

export type CookieConsentValue = 'all' | 'necessary';

export function readCookieConsent(): CookieConsentValue | null {
  if (typeof window === 'undefined') return null;
  try {
    const value = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (value === 'all' || value === 'necessary') return value;
    return null;
  } catch {
    return null;
  }
}

export function hasAdvertisingConsent(): boolean {
  return readCookieConsent() === 'all';
}

export function setCookieConsent(value: CookieConsentValue): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, value);
  } catch {
    /* localStorage can throw in private browsing */
  }
  window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_EVENT, { detail: value }));
}

export function openCookieBanner(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(COOKIE_BANNER_OPEN_EVENT));
}
