'use client'

import React, { useEffect } from 'react'

// ── ✏️  NUR DIESE ZEILE ÄNDERN sobald der Pretix-Account steht ────────────────
//    Format: https://pretix.eu/<organiser-slug>/<event-slug>/
//    Beispiel: https://pretix.eu/mirisbodypiercing/wetzlar2027/
const PRETIX_EVENT_URL = 'PLACEHOLDER'
// ─────────────────────────────────────────────────────────────────────────────


export function PretixWidget() {
  const isReady = PRETIX_EVENT_URL !== 'PLACEHOLDER'

  useEffect(() => {
    if (!isReady) return

    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = 'https://pretix.eu/widget/v1.css'
    document.head.appendChild(link)

    const script = document.createElement('script')
    script.src = 'https://pretix.eu/widget/v1.de.js'
    script.async = true
    document.head.appendChild(script)

    return () => {
      document.head.removeChild(link)
      document.head.removeChild(script)
    }
  }, [isReady])

  if (!isReady) {
    return (
      <div
        style={{
          border: '1px dashed rgba(196,30,58,0.25)',
          padding: '2rem 2.5rem',
          backgroundColor: 'rgba(196,30,58,0.03)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.75rem',
          textAlign: 'center',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-cinzel)',
            fontSize: '0.55rem',
            letterSpacing: '0.3em',
            color: 'var(--color-accent)',
            textTransform: 'uppercase',
          }}
        >
          Ticket-Shop — folgt in Kürze
        </span>
        <p
          style={{
            fontFamily: 'var(--font-dm-sans)',
            fontSize: '0.82rem',
            color: 'var(--color-text-muted)',
            lineHeight: 1.65,
            maxWidth: '360px',
          }}
        >
          Der Ticket-Kauf wird direkt hier auf der Seite möglich sein —
          kein Weiterleiten auf externe Seiten.
        </p>
        <p
          style={{
            fontFamily: 'var(--font-dm-sans)',
            fontSize: '0.72rem',
            color: 'var(--color-text-dim)',
          }}
        >
          Fragen?{' '}
          <a
            href="mailto:info@mirisbodypiercing.de"
            style={{
              color: 'var(--color-text-muted)',
              textDecoration: 'underline',
              textDecorationColor: 'var(--color-border)',
            }}
          >
            info@mirisbodypiercing.de
          </a>
        </p>
      </div>
    )
  }

  // React.createElement umgeht TypeScript-Prüfung für Custom Elements
  return React.createElement('pretix-widget', { event: PRETIX_EVENT_URL })
}
