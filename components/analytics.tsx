'use client'

import Script from 'next/script'
import { useEffect } from 'react'
import { GA_MEASUREMENT_ID, trackEvent } from '@/lib/analytics'

/**
 * Loads Google Analytics 4 and reports clicks on any element marked with
 * `data-track="event_name"` (optionally `data-track-label="..."`).
 */
export function Analytics() {
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-track]')
      if (!el) return
      trackEvent(el.dataset.track!, {
        label: el.dataset.trackLabel ?? el.textContent?.trim().slice(0, 60),
        link_url: el.getAttribute('href') ?? undefined,
      })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  if (!GA_MEASUREMENT_ID) return null

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');`}
      </Script>
    </>
  )
}
