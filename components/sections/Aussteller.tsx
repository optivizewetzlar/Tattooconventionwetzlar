'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MagneticButton } from '@/components/ui/MagneticButton'

interface PricingCardProps {
  name: string
  price: number
  unit: string
  features: string[]
  badge?: string
  highlight?: boolean
  delay?: number
  inView: boolean
}

function PricingCard({ name, price, unit, features, badge, highlight, delay = 0, inView }: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6, boxShadow: '0 24px 80px rgba(196,30,58,0.22)' }}
      style={{
        position: 'relative',
        backgroundColor: 'var(--color-bg-card)',
        border: `1px solid ${highlight ? 'rgba(196,30,58,0.35)' : 'var(--color-border)'}`,
        padding: '2.5rem 2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
      }}
    >
      {/* Badge */}
      {badge && (
        <div
          style={{
            position: 'absolute',
            top: '-1px',
            right: '1.5rem',
            backgroundColor: 'var(--color-accent)',
            color: '#fff',
            fontFamily: 'var(--font-dm-sans)',
            fontSize: '0.62rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            padding: '0.3rem 0.75rem',
          }}
        >
          {badge}
        </div>
      )}

      {/* Name */}
      <div>
        <p
          style={{
            fontFamily: 'var(--font-cinzel)',
            fontSize: '0.65rem',
            letterSpacing: '0.3em',
            color: 'var(--color-text-muted)',
            textTransform: 'uppercase',
            marginBottom: '0.4rem',
          }}
        >
          {name}
        </p>

        {/* Price */}
        <div className="flex items-end gap-2">
          <span
            style={{
              fontFamily: 'var(--font-bebas)',
              fontSize: '4rem',
              lineHeight: 1,
              color: 'var(--color-accent)',
              letterSpacing: '0.02em',
            }}
          >
            € {price}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-dm-sans)',
              fontSize: '0.75rem',
              color: 'var(--color-text-dim)',
              marginBottom: '0.4rem',
            }}
          >
            {unit}
          </span>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: '1px', backgroundColor: 'var(--color-border)' }} />

      {/* Features */}
      <ul className="flex flex-col gap-3">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-3">
            <span
              style={{
                color: 'var(--color-accent)',
                fontSize: '0.65rem',
                marginTop: '0.15rem',
                flexShrink: 0,
              }}
            >
              ◆
            </span>
            <span
              style={{
                fontFamily: 'var(--font-dm-sans)',
                fontSize: '0.85rem',
                color: 'var(--color-text-muted)',
                lineHeight: 1.5,
              }}
            >
              {f}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <div className="mt-auto pt-2">
        <MagneticButton
          href="mailto:info@mirisbodypiercing.de?subject=Aussteller%20Anmeldung%20Wetzlar%20Tattoo%20Convention%202027"
          variant={highlight ? 'filled' : 'ghost'}
          className="w-full justify-center"
        >
          Jetzt buchen →
        </MagneticButton>
      </div>

      {/* Corner accent for highlight card */}
      {highlight && (
        <>
          <span aria-hidden style={{ position: 'absolute', top: 0, left: 0, width: '20px', height: '20px', borderTop: '1px solid var(--color-accent)', borderLeft: '1px solid var(--color-accent)' }} />
          <span aria-hidden style={{ position: 'absolute', bottom: 0, right: 0, width: '20px', height: '20px', borderBottom: '1px solid var(--color-accent)', borderRight: '1px solid var(--color-accent)' }} />
        </>
      )}
    </motion.div>
  )
}

export function Aussteller() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section
      ref={ref}
      id="aussteller"
      className="relative py-28 px-6 md:px-12 overflow-hidden"
    >
      {/* Background: hall overview darkened */}
      <div className="absolute inset-0" aria-hidden>
        <img
          src="/Gallery/hall-overview-1.jpeg"
          alt=""
          loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.13 }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.96) 100%)',
        }} />
      </div>

      <div className="relative z-10 max-w-[960px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 flex flex-col gap-3"
        >
          <div className="flex items-center gap-3">
            <span style={{ display: 'block', width: '24px', height: '1px', backgroundColor: 'var(--color-accent)' }} />
            <span style={{ fontFamily: 'var(--font-cinzel)', fontSize: '0.62rem', letterSpacing: '0.3em', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>
              Aussteller
            </span>
          </div>
          <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--color-text)', lineHeight: 1.1 }}>
            Werde Teil der Convention.
          </h2>
          <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.9rem', color: 'var(--color-text-muted)', maxWidth: '480px', lineHeight: 1.7 }}>
            Präsentiere dein Studio vor hunderten Tattoo-Enthusiasten. Zwei Optionen — eine Convention.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <PricingCard
            name="Komplettstand"
            price={650}
            unit="inkl. MwSt."
            features={[
              '3,5 m × 3,5 m exklusiv',
              'Platz für 2 Artists',
              'Eigene Fläche, komplett für dich',
              'Eintrag im Convention-Programm',
            ]}
            delay={0.15}
            inView={inView}
          />
          <PricingCard
            name="Box-Platz"
            price={325}
            unit="inkl. MwSt."
            features={[
              '1 Artist-Platz',
              'Geteilte Box',
              'Shared Space mit anderem Artist',
              'Eintrag im Convention-Programm',
            ]}
            badge="Noch verfügbar"
            highlight
            delay={0.28}
            inView={inView}
          />
        </div>

        {/* Trust line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="mt-10 flex flex-col md:flex-row items-center justify-center gap-4"
        >
          <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.8rem', color: 'var(--color-text-dim)', textAlign: 'center' }}>
            Bereits bekannte Studios aus der 1. Convention dabei —{' '}
            <a
              href="mailto:info@mirisbodypiercing.de"
              style={{ color: 'var(--color-text-muted)', textDecoration: 'underline', textDecorationColor: 'var(--color-border)' }}
            >
              jetzt Platz sichern
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
