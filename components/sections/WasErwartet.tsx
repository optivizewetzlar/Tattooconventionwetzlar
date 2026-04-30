'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

/* ── SVG Icons (gothic-minimal) ─────────────────────────── */

function TattooGunIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 20 L18 20 L18 16 L28 16 L28 24 L18 24 L18 20" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M28 18 L34 18 L36 20 L34 22 L28 22" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M13 16 L13 10 M13 24 L13 30" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <circle cx="13" cy="20" r="1.5" fill="currentColor"/>
      <path d="M36 20 L40 20" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="1 2"/>
      <path d="M6 18 L2 20 L6 22" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function TrophyIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 8 L28 8 L26 22 C26 27 14 27 14 22 Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M14 22 L14 30 M26 22 L26 30" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M11 30 L29 30" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M12 10 L6 10 C6 10 5 18 12 18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M28 10 L34 10 C34 10 35 18 28 18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M17 13 L20 10 L23 13 L21 17 L20 16 L19 17 Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function MusicIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 30 L16 12 L32 8 L32 26" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="13" cy="30" r="3" stroke="currentColor" strokeWidth="1.2"/>
      <circle cx="29" cy="26" r="3" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M16 16 L32 12" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
    </svg>
  )
}

function PiercingIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="11" stroke="currentColor" strokeWidth="1.2"/>
      <circle cx="20" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M20 11.5 L20 31" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeDasharray="2 3"/>
      <circle cx="20" cy="9" r="1" fill="currentColor"/>
    </svg>
  )
}

function ShoppingIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 14 L8 32 L32 32 L30 14 Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M15 14 C15 10 25 10 25 14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M15 19 C15 23 25 23 25 19" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M14 22 L16 22 M24 22 L26 22" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
    </svg>
  )
}

function FlashIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M23 6 L14 22 L20 22 L17 34 L26 18 L20 18 Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8 8 L10 12 M32 8 L30 12" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
      <path d="M5 20 L9 20 M31 20 L35 20" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
    </svg>
  )
}

/* ── Feature data ─────────────────────────────────────────── */

const FEATURES = [
  {
    Icon: TattooGunIcon,
    title: 'Live-Tattoos',
    description: 'Über 50 Artists stechen live — von Fine-Line über Japanese bis Neo-Traditional. Watch the art happen.',
    delay: 0.1,
  },
  {
    Icon: TrophyIcon,
    title: 'Tattoo-Wettbewerb',
    description: 'Kategorien für jeden Stil und jede Größe. Eine Jury aus der Szene bewertet die besten Arbeiten.',
    delay: 0.18,
  },
  {
    Icon: MusicIcon,
    title: 'Musik & DJ',
    description: 'Live-Sound durch die gesamte Buderus Arena — Dark Electronic, Metal, Bass. Atmosphäre pur.',
    delay: 0.26,
  },
  {
    Icon: PiercingIcon,
    title: 'Piercing-Artists',
    description: 'Professionelle Piercings direkt vor Ort — von klassisch bis extrem. Body Mod auf höchstem Niveau.',
    delay: 0.34,
  },
  {
    Icon: ShoppingIcon,
    title: 'Shopping & Merch',
    description: 'Tattoo-Supplies, Kunstdrucke, Flash-Sheets und exklusives Convention-Merch — nur hier.',
    delay: 0.42,
  },
  {
    Icon: FlashIcon,
    title: 'Flash-Tattoos',
    description: 'Spontan gestochen, direkt von der Vorlage. Schnell, erschwinglich, für immer.',
    delay: 0.5,
  },
]

/* ── Feature Card ─────────────────────────────────────────── */

interface FeatureCardProps {
  Icon: React.FC
  title: string
  description: string
  delay: number
  inView: boolean
}

function FeatureCard({ Icon, title, description, delay, inView }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      whileHover="hover"
      style={{ position: 'relative', cursor: 'default' }}
    >
      {/* Hover border glow layer */}
      <motion.div
        variants={{
          hover: { opacity: 1 },
        }}
        initial={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        style={{
          position: 'absolute',
          inset: '-1px',
          border: '1px solid rgba(196,30,58,0.55)',
          boxShadow: '0 0 28px rgba(196,30,58,0.12), inset 0 0 20px rgba(196,30,58,0.04)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          backgroundColor: 'var(--color-bg-card)',
          border: '1px solid var(--color-border)',
          padding: '2rem 1.75rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          height: '100%',
        }}
      >
        {/* Icon */}
        <motion.div
          variants={{ hover: { color: 'var(--color-accent)' } }}
          style={{
            color: 'var(--color-text-dim)',
            transition: 'color 0.3s',
          }}
        >
          <Icon />
        </motion.div>

        {/* Top accent line on hover */}
        <motion.div
          variants={{ hover: { scaleX: 1 } }}
          initial={{ scaleX: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '1px',
            backgroundColor: 'var(--color-accent)',
            transformOrigin: 'left',
          }}
        />

        {/* Text */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <p style={{
            fontFamily: 'var(--font-bebas)',
            fontSize: '1.35rem',
            letterSpacing: '0.08em',
            color: 'var(--color-text)',
            lineHeight: 1,
          }}>
            {title}
          </p>
          <p style={{
            fontFamily: 'var(--font-dm-sans)',
            fontSize: '0.82rem',
            color: 'var(--color-text-muted)',
            lineHeight: 1.65,
          }}>
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

/* ── Section ──────────────────────────────────────────────── */

export function WasErwartet() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <section
      ref={ref}
      id="erwartet"
      className="relative py-28 px-6 md:px-12 overflow-hidden"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      {/* Top separator */}
      <div aria-hidden style={{
        position: 'absolute', top: 0, left: '8%', right: '8%',
        height: '1px',
        background: 'linear-gradient(to right, transparent, var(--color-border), transparent)',
      }} />

      {/* Background ornament number */}
      <div aria-hidden style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        fontFamily: 'var(--font-bebas)',
        fontSize: 'clamp(16rem, 30vw, 28rem)',
        color: 'rgba(196,30,58,0.025)',
        letterSpacing: '-0.05em',
        lineHeight: 1,
        userSelect: 'none',
        pointerEvents: 'none',
        whiteSpace: 'nowrap',
      }}>
        2027
      </div>

      <div className="relative z-10 max-w-[1100px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 flex flex-col gap-3"
        >
          <div className="flex items-center gap-3">
            <span style={{ display: 'block', width: '24px', height: '1px', backgroundColor: 'var(--color-accent)' }} />
            <span style={{
              fontFamily: 'var(--font-cinzel)',
              fontSize: '0.62rem',
              letterSpacing: '0.3em',
              color: 'var(--color-text-muted)',
              textTransform: 'uppercase',
            }}>
              Was dich erwartet
            </span>
          </div>

          <h2 style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            color: 'var(--color-text)',
            lineHeight: 1.1,
          }}>
            Zwei Tage. Kein Ende.
          </h2>

          <p style={{
            fontFamily: 'var(--font-dm-sans)',
            fontSize: '0.9rem',
            color: 'var(--color-text-muted)',
            maxWidth: '440px',
            lineHeight: 1.7,
          }}>
            Die Buderus Arena verwandelt sich in das Epizentrum der deutschen Tattoo-Szene — 48 Stunden lang.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          style={{ alignItems: 'stretch' }}
        >
          {FEATURES.map((f, i) => (
            <FeatureCard key={i} {...f} inView={inView} />
          ))}
        </div>

        {/* Stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.65, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-16 max-w-sm md:max-w-none mx-auto"
        >
          {[
            { num: '50+', label: 'Artists' },
            { num: '2', label: 'Tage' },
            { num: '1', label: 'Arena' },
            { num: '∞', label: 'Tinte' },
          ].map(({ num, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <span style={{
                fontFamily: 'var(--font-bebas)',
                fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
                color: 'var(--color-accent)',
                lineHeight: 1,
                letterSpacing: '0.04em',
              }}>
                {num}
              </span>
              <span style={{
                fontFamily: 'var(--font-cinzel)',
                fontSize: '0.58rem',
                letterSpacing: '0.28em',
                color: 'var(--color-text-dim)',
                textTransform: 'uppercase',
              }}>
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
