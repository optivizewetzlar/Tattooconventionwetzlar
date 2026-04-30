'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const HOURS = [
  { day: 'Samstag', date: '13. Februar 2027', time: '10:00 – 19:00 Uhr' },
  { day: 'Sonntag', date: '14. Februar 2027', time: '10:00 – 18:00 Uhr' },
]

const TRANSPORT = [
  {
    mode: 'PKW',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 10 L5 5 L15 5 L17 10 L17 14 L3 14 Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="6" cy="14" r="1.5" stroke="currentColor" strokeWidth="1"/>
        <circle cx="14" cy="14" r="1.5" stroke="currentColor" strokeWidth="1"/>
        <path d="M3 10 L17 10" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    ),
    info: 'Kostenlose Parkplätze direkt an der Arena',
  },
  {
    mode: 'ÖPNV',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="4" y="3" width="12" height="13" rx="1" stroke="currentColor" strokeWidth="1"/>
        <path d="M4 9 L16 9" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
        <circle cx="7" cy="13" r="1" stroke="currentColor" strokeWidth="1"/>
        <circle cx="13" cy="13" r="1" stroke="currentColor" strokeWidth="1"/>
        <path d="M7 16 L7 18 M13 16 L13 18" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    ),
    info: 'Bus Linie 10 · Haltestelle Buderus Arena · ca. 5 Min vom Hbf',
  },
  {
    mode: 'Bahn',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M8 2 L12 2 L12 4 L8 4 Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="4" y="4" width="12" height="10" rx="1" stroke="currentColor" strokeWidth="1"/>
        <path d="M4 9 L16 9" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
        <circle cx="7" cy="12.5" r="1" stroke="currentColor" strokeWidth="1"/>
        <circle cx="13" cy="12.5" r="1" stroke="currentColor" strokeWidth="1"/>
        <path d="M6 15 L4 18 M14 15 L16 18" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    ),
    info: 'Wetzlar Hbf · 10 Min mit dem Bus oder Taxi',
  },
]

export function Location() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <section
      ref={ref}
      id="anfahrt"
      className="relative overflow-hidden"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      {/* Top separator */}
      <div aria-hidden style={{
        position: 'absolute', top: 0, left: '8%', right: '8%', zIndex: 1,
        height: '1px',
        background: 'linear-gradient(to right, transparent, var(--color-border), transparent)',
      }} />

      {/* Map full-width */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1, ease: 'easeOut' }}
        style={{ position: 'relative', height: 'clamp(260px, 40vw, 420px)', overflow: 'hidden' }}
      >
        {/* Dark overlay on top of map */}
        <div style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.55) 100%)',
          pointerEvents: 'none',
        }} />

        <iframe
          title="Buderus Arena Wetzlar"
          src="https://maps.google.com/maps?q=Buderus+Arena+Wetzlar&t=&z=15&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="100%"
          style={{
            border: 'none',
            display: 'block',
            filter: 'grayscale(1) invert(0.85) contrast(0.9) brightness(0.5)',
          }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

        {/* Location pin overlay */}
        <div style={{
          position: 'absolute',
          bottom: '1.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          backgroundColor: 'var(--color-accent)',
          padding: '0.4rem 1rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <circle cx="6" cy="5" r="2.5" stroke="#fff" strokeWidth="1"/>
            <path d="M6 8 C6 8 2 11 2 5 C2 2.8 3.8 1 6 1 C8.2 1 10 2.8 10 5 C10 11 6 8 6 8Z" stroke="#fff" strokeWidth="1" fill="none"/>
          </svg>
          <span style={{
            fontFamily: 'var(--font-cinzel)',
            fontSize: '0.6rem',
            letterSpacing: '0.2em',
            color: '#fff',
            textTransform: 'uppercase',
          }}>
            Buderus Arena Wetzlar
          </span>
        </div>
      </motion.div>

      {/* Info grid below map */}
      <div className="px-6 md:px-12 py-16">
        <div className="max-w-[1100px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">

            {/* Address */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-4"
            >
              <div className="flex items-center gap-3">
                <span style={{ display: 'block', width: '20px', height: '1px', backgroundColor: 'var(--color-accent)' }} />
                <span style={{
                  fontFamily: 'var(--font-cinzel)',
                  fontSize: '0.58rem',
                  letterSpacing: '0.28em',
                  color: 'var(--color-text-muted)',
                  textTransform: 'uppercase',
                }}>
                  Adresse
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                <p style={{
                  fontFamily: 'var(--font-playfair)',
                  fontSize: '1.1rem',
                  fontStyle: 'italic',
                  color: 'var(--color-text)',
                  lineHeight: 1.3,
                }}>
                  Buderus Arena
                </p>
                <p style={{
                  fontFamily: 'var(--font-dm-sans)',
                  fontSize: '0.82rem',
                  color: 'var(--color-text-muted)',
                  lineHeight: 1.7,
                }}>
                  Am Fischbächel 7<br />
                  35578 Wetzlar<br />
                  Hessen, Deutschland
                </p>
                <a
                  href="https://maps.google.com/?q=Buderus+Arena+Wetzlar"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: 'var(--font-dm-sans)',
                    fontSize: '0.72rem',
                    color: 'var(--color-text-dim)',
                    textDecoration: 'underline',
                    textDecorationColor: 'var(--color-border)',
                    marginTop: '0.5rem',
                    display: 'inline-block',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-accent)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-text-dim)')}
                >
                  In Google Maps öffnen →
                </a>
              </div>
            </motion.div>

            {/* Opening hours */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.28, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-4"
            >
              <div className="flex items-center gap-3">
                <span style={{ display: 'block', width: '20px', height: '1px', backgroundColor: 'var(--color-accent)' }} />
                <span style={{
                  fontFamily: 'var(--font-cinzel)',
                  fontSize: '0.58rem',
                  letterSpacing: '0.28em',
                  color: 'var(--color-text-muted)',
                  textTransform: 'uppercase',
                }}>
                  Öffnungszeiten
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {HOURS.map((h) => (
                  <div key={h.day} style={{
                    borderLeft: '1px solid var(--color-border)',
                    paddingLeft: '1rem',
                  }}>
                    <p style={{
                      fontFamily: 'var(--font-bebas)',
                      fontSize: '0.95rem',
                      letterSpacing: '0.1em',
                      color: 'var(--color-text)',
                      lineHeight: 1,
                      marginBottom: '0.2rem',
                    }}>
                      {h.day}
                    </p>
                    <p style={{
                      fontFamily: 'var(--font-dm-sans)',
                      fontSize: '0.72rem',
                      color: 'var(--color-text-dim)',
                      marginBottom: '0.15rem',
                    }}>
                      {h.date}
                    </p>
                    <p style={{
                      fontFamily: 'var(--font-dm-sans)',
                      fontSize: '0.82rem',
                      color: 'var(--color-text-muted)',
                      fontWeight: 500,
                    }}>
                      {h.time}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Transport */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.42, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-4"
            >
              <div className="flex items-center gap-3">
                <span style={{ display: 'block', width: '20px', height: '1px', backgroundColor: 'var(--color-accent)' }} />
                <span style={{
                  fontFamily: 'var(--font-cinzel)',
                  fontSize: '0.58rem',
                  letterSpacing: '0.28em',
                  color: 'var(--color-text-muted)',
                  textTransform: 'uppercase',
                }}>
                  Anfahrt
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {TRANSPORT.map((t) => (
                  <div key={t.mode} className="flex items-start gap-3">
                    <div style={{
                      color: 'var(--color-text-dim)',
                      flexShrink: 0,
                      marginTop: '0.1rem',
                    }}>
                      {t.icon}
                    </div>
                    <div>
                      <p style={{
                        fontFamily: 'var(--font-bebas)',
                        fontSize: '0.9rem',
                        letterSpacing: '0.1em',
                        color: 'var(--color-text)',
                        lineHeight: 1,
                        marginBottom: '0.2rem',
                      }}>
                        {t.mode}
                      </p>
                      <p style={{
                        fontFamily: 'var(--font-dm-sans)',
                        fontSize: '0.78rem',
                        color: 'var(--color-text-muted)',
                        lineHeight: 1.55,
                      }}>
                        {t.info}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
