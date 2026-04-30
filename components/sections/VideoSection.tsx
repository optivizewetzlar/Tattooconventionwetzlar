'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'

const VIDEO_SRC = '/Loop%20von%20der%20letzten%20Convention%20(Handy%20Format).mp4'

const STATS = [
  { num: '292', label: 'Artists' },
  { num: '1.200+', label: 'Besucher' },
  { num: '1', label: 'Ausverkauft' },
]

export function VideoSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section
      ref={ref}
      className="relative py-36 px-6 md:px-12 overflow-hidden"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      {/* Subtle top separator line */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: '8%',
          right: '8%',
          height: '1px',
          background: 'linear-gradient(to right, transparent, var(--color-border), transparent)',
        }}
      />

      {/* Background ghost text */}
      <div aria-hidden style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        fontFamily: 'var(--font-bebas)',
        fontSize: 'clamp(8rem, 20vw, 18rem)',
        color: 'rgba(240,236,228,0.018)',
        letterSpacing: '-0.04em',
        lineHeight: 1,
        userSelect: 'none',
        pointerEvents: 'none',
        whiteSpace: 'nowrap',
      }}>
        AFTERMOVIE
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto">
        {/* Section headline */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-center flex flex-col gap-3 items-center"
          style={{ marginBottom: '4.5rem' }}
        >
          <div className="flex items-center gap-3">
            <span style={{ display: 'block', width: '24px', height: '1px', backgroundColor: 'var(--color-accent)' }} />
            <span style={{ fontFamily: 'var(--font-cinzel)', fontSize: '0.62rem', letterSpacing: '0.3em', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>
              Aftermovie 2026
            </span>
            <span style={{ display: 'block', width: '24px', height: '1px', backgroundColor: 'var(--color-accent)' }} />
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-playfair)',
              fontSize: 'clamp(2rem, 4.5vw, 3.8rem)',
              fontStyle: 'italic',
              color: 'var(--color-text)',
              lineHeight: 1.15,
            }}
          >
            Die Energie spricht für sich.
          </h2>
        </motion.div>

        {/* Video + Poster row */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-14 md:gap-20">

          {/* ── Video column ──────────────────────────────────────────── */}
          <div className="flex flex-col items-center gap-7">

            {/* Video container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.93, y: 36 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                width: 'min(400px, 88vw)',
                position: 'relative',
                border: '1px solid var(--color-border)',
                boxShadow: '0 32px 100px rgba(196,30,58,0.15), 0 8px 40px rgba(0,0,0,0.7)',
              }}
            >
              {/* Red corner accents */}
              {['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'].map((pos, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className={`absolute ${pos} w-5 h-5`}
                  style={{
                    borderColor: 'var(--color-accent)',
                    borderStyle: 'solid',
                    borderWidth:
                      i === 0 ? '1px 0 0 1px' :
                      i === 1 ? '1px 1px 0 0' :
                      i === 2 ? '0 0 1px 1px' :
                               '0 1px 1px 0',
                  }}
                />
              ))}

              <video
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                src={VIDEO_SRC}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  backgroundColor: '#000',
                }}
              />
            </motion.div>

            {/* Stats under video */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.55, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'flex', alignItems: 'center' }}
            >
              {STATS.map(({ num, label }, i) => (
                <div
                  key={label}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.15rem',
                    padding: '0 clamp(0.8rem, 3.5vw, 1.8rem)',
                    borderLeft: i > 0 ? '1px solid var(--color-border)' : 'none',
                  }}
                >
                  <span style={{
                    fontFamily: 'var(--font-bebas)',
                    fontSize: 'clamp(1.2rem, 4.5vw, 1.6rem)',
                    color: 'var(--color-accent)',
                    letterSpacing: '0.06em',
                    lineHeight: 1,
                  }}>
                    {num}
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-cinzel)',
                    fontSize: 'clamp(0.4rem, 1.2vw, 0.5rem)',
                    letterSpacing: '0.16em',
                    color: 'var(--color-text-dim)',
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                  }}>
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Poster column ─────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.38, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:flex flex-col gap-8 items-start"
            style={{ maxWidth: '280px' }}
          >
            {/* Poster */}
            <div style={{ position: 'relative', width: '100%' }}>
              <div aria-hidden style={{
                position: 'absolute',
                bottom: '-10%',
                left: '5%',
                right: '5%',
                height: '40%',
                background: 'radial-gradient(ellipse, rgba(196,30,58,0.22) 0%, transparent 70%)',
                filter: 'blur(22px)',
              }} />
              <Image
                src="/Logo erste convention.png"
                alt="Logo 1. Wetzlar Tattoo Convention 2026"
                width={280}
                height={280}
                style={{
                  width: '100%',
                  height: 'auto',
                  filter: 'drop-shadow(0 10px 44px rgba(196,30,58,0.2))',
                  position: 'relative',
                  zIndex: 1,
                }}
              />
            </div>

            {/* Pull quote */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ width: '36px', height: '1px', backgroundColor: 'var(--color-accent)' }} />
              <p style={{
                fontFamily: 'var(--font-playfair)',
                fontSize: '1.1rem',
                fontStyle: 'italic',
                lineHeight: 1.45,
                color: 'var(--color-text)',
              }}>
                "Die Buderus Arena war voll. Bis auf den letzten Platz."
              </p>
              <p style={{
                fontFamily: 'var(--font-dm-sans)',
                fontSize: '0.75rem',
                lineHeight: 1.6,
                color: 'var(--color-text-muted)',
              }}>
                Die erste Convention. Februar 2026. Wetzlar.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '200px',
          background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.5))',
          pointerEvents: 'none',
        }}
      />
    </section>
  )
}
