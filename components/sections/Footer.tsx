'use client'

import { motion } from 'framer-motion'

/* ── Social Icons ─────────────────────────────────────────── */

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.4"/>
      <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.4"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

const SOCIALS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/mirisbodypiercing',
    Icon: InstagramIcon,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/mirisbodypiercing',
    Icon: FacebookIcon,
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@mirisbodypiercing',
    Icon: TikTokIcon,
  },
]

const NAV_LINKS = [
  { label: 'Was dich erwartet', href: '#erwartet' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Aussteller', href: '#aussteller' },
  { label: 'Tickets', href: '#tickets' },
  { label: 'Anfahrt', href: '#anfahrt' },
]

/* ── Footer ───────────────────────────────────────────────── */

export function Footer() {
  return (
    <footer
      style={{
        backgroundColor: '#050505',
        borderTop: '1px solid var(--color-border)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle background glow */}
      <div aria-hidden style={{
        position: 'absolute',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '600px',
        height: '300px',
        background: 'radial-gradient(ellipse at center bottom, rgba(196,30,58,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="relative z-10 max-w-[1100px] mx-auto px-6 md:px-12">

        {/* Top section */}
        <div className="pt-16 pb-12 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">

          {/* Brand */}
          <div className="flex flex-col gap-5">
            {/* Logo wordmark */}
            <div>
              <p style={{
                fontFamily: 'var(--font-cinzel)',
                fontSize: '0.95rem',
                letterSpacing: '0.22em',
                color: 'var(--color-text)',
                textTransform: 'uppercase',
                lineHeight: 1.4,
              }}>
                Wetzlar<br />
                <span style={{ color: 'var(--color-accent)' }}>Tattoo</span> Convention
              </p>
              <p style={{
                fontFamily: 'var(--font-dm-sans)',
                fontSize: '0.72rem',
                color: 'var(--color-text-dim)',
                marginTop: '0.5rem',
                letterSpacing: '0.06em',
              }}>
                13.–14. Februar 2027 · Buderus Arena
              </p>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  style={{
                    color: 'var(--color-text-dim)',
                    transition: 'color 0.2s, transform 0.2s',
                    display: 'inline-flex',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = 'var(--color-text-muted)'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = 'var(--color-text-dim)'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  <Icon />
                </a>
              ))}
            </div>

            {/* Contact */}
            <a
              href="mailto:info@mirisbodypiercing.de"
              style={{
                fontFamily: 'var(--font-dm-sans)',
                fontSize: '0.75rem',
                color: 'var(--color-text-dim)',
                textDecoration: 'none',
                transition: 'color 0.2s',
                display: 'inline-block',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-text-muted)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-text-dim)')}
            >
              info@mirisbodypiercing.de
            </a>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-4">
            <p style={{
              fontFamily: 'var(--font-cinzel)',
              fontSize: '0.58rem',
              letterSpacing: '0.28em',
              color: 'var(--color-text-dim)',
              textTransform: 'uppercase',
              marginBottom: '0.5rem',
            }}>
              Navigation
            </p>
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  style={{
                    fontFamily: 'var(--font-dm-sans)',
                    fontSize: '0.82rem',
                    color: 'var(--color-text-muted)',
                    textDecoration: 'none',
                    transition: 'color 0.2s, paddingLeft 0.2s',
                    display: 'inline-block',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = 'var(--color-text)'
                    e.currentTarget.style.paddingLeft = '6px'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = 'var(--color-text-muted)'
                    e.currentTarget.style.paddingLeft = '0'
                  }}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {/* Optivize credit */}
          <div className="flex flex-col gap-4">
            <p style={{
              fontFamily: 'var(--font-cinzel)',
              fontSize: '0.58rem',
              letterSpacing: '0.28em',
              color: 'var(--color-text-dim)',
              textTransform: 'uppercase',
              marginBottom: '0.5rem',
            }}>
              Gemacht von
            </p>

            <a
              href="https://optivize.de"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                flexDirection: 'column',
                gap: '0.4rem',
                textDecoration: 'none',
                width: 'fit-content',
                position: 'relative',
                paddingBottom: '0.75rem',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget.querySelector('[data-name]') as HTMLElement
                const line = e.currentTarget.querySelector('[data-line]') as HTMLElement
                if (el) el.style.color = 'var(--color-text)'
                if (line) line.style.width = '100%'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget.querySelector('[data-name]') as HTMLElement
                const line = e.currentTarget.querySelector('[data-line]') as HTMLElement
                if (el) el.style.color = 'var(--color-text-muted)'
                if (line) line.style.width = '0%'
              }}
            >
              <span
                data-name
                style={{
                  fontFamily: 'var(--font-bebas)',
                  fontSize: '1.8rem',
                  letterSpacing: '0.08em',
                  color: 'var(--color-text-muted)',
                  lineHeight: 1,
                  transition: 'color 0.3s',
                }}
              >
                OPTIVIZE ↗
              </span>
              <span style={{
                fontFamily: 'var(--font-dm-sans)',
                fontSize: '0.72rem',
                color: 'var(--color-text-dim)',
                lineHeight: 1.5,
              }}>
                Digitalagentur aus Wetzlar.<br />
                Websites die verkaufen.
              </span>
              <span
                data-line
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  height: '1px',
                  width: '0%',
                  backgroundColor: 'var(--color-accent)',
                  transition: 'width 0.4s ease',
                }}
              />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div style={{
          height: '1px',
          background: 'linear-gradient(to right, transparent, var(--color-border), transparent)',
        }} />

        {/* Bottom bar */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p style={{
            fontFamily: 'var(--font-dm-sans)',
            fontSize: '0.72rem',
            color: 'var(--color-text-dim)',
          }}>
            © 2027 MirisBodyPiercing · Alle Rechte vorbehalten
          </p>

          <div className="flex items-center gap-6">
            {[
              { label: 'Impressum', href: '/impressum' },
              { label: 'Datenschutz', href: '/datenschutz' },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                style={{
                  fontFamily: 'var(--font-dm-sans)',
                  fontSize: '0.72rem',
                  color: 'var(--color-text-dim)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-text-muted)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-text-dim)')}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
