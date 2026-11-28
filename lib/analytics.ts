/**
 * Google Analytics 4 measurement ID, e.g. 'G-XXXXXXXXXX'.
 * Leave empty to disable analytics entirely (no script is loaded).
 */
export const GA_MEASUREMENT_ID = ''

type Gtag = (command: 'event', name: string, params?: Record<string, unknown>) => void

/** Send a custom GA4 event. Does nothing if analytics is disabled or blocked. */
export function trackEvent(name: string, params?: Record<string, unknown>) {
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined') return
  const gtag = (window as unknown as { gtag?: Gtag }).gtag
  gtag?.('event', name, params)
}
