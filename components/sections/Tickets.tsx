'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { PretixWidget } from '@/components/ui/PretixWidget'

const TICKETS = [
  {
    label: 'Tageskarte',
    day: 'Samstag',
    date: '13. Februar',
    price: 15,
    badge: null,
    number: '002027',
    rotation: -3.5,
    delay: 0.1,
  },
  {
    label: 'Wochenendticket',
    day: 'Sa + So',
    date: '13. + 14. Februar',
    price: 20,
    badge: 'Best Value',
    number: '002027',
    rotation: 0,
    delay: 0.22,
  },
  {
    label: 'Tageskarte',
    day: 'Sonntag',
    date: '14. Februar',
    price: 15,
    badge: null,
    number: '002027',
    rotation: 3.5,
    delay: 0.1,
  },
]

interface TicketProps {
  label: string
  day: string
  date: string
  price: number
  badge: string | null
  number: string
  rotation: number
  delay: number
  inView: boolean
  index: number
  fullWidth?: boolean
}

function TicketCard({ label, day, date, price, badge, number, rotation, delay, inView, index, fullWidth }: TicketProps) {
  const zIndex = index === 1 ? 3 : index === 0 ? 2 : 1

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotate: rotation }}
      animate={inView ? { opacity: 1, y: 0, rotate: rotation } : {}}
      transition={{ delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -10, rotate: 0, scale: 1.03, zIndex: 10 }}
      style={{
        position: 'relative',
        zIndex,
        width: fullWidth ? '100%' : 'clamp(200px, 28vw, 280px)',
        flexShrink: 0,
        cursor: 'pointer',
        marginLeft: fullWidth ? 0 : (index > 0 ? 'clamp(-2.5rem, -5vw, -3.5rem)' : 0),
        transformOrigin: 'bottom center',
      }}
    >
      {/* Ticket body — consistent styling for all */}
      <div
        style={{
          position: 'relative',
          backgroundColor: 'var(--color-bg-raised)',
          border: '1px solid rgba(240,236,228,0.1)',
          overflow: 'hidden',
          boxShadow: '0 10px 48px rgba(0,0,0,0.55)',
        }}
      >
        {/* "Best Value" badge — subtle, not overwhelming */}
        {badge && (
          <div style={{
            position: 'absolute',
            top: '0.75rem',
            right: '0.75rem',
            fontFamily: 'var(--font-cinzel)',
            fontSize: '0.44rem',
            letterSpacing: '0.2em',
            color: 'var(--color-accent)',
            textTransform: 'uppercase',
            border: '1px solid rgba(196,30,58,0.3)',
            padding: '0.2rem 0.5rem',
          }}>
            {badge}
          </div>
        )}

        {/* Watermark ticket number */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            bottom: '-0.5rem',
            right: '-0.5rem',
            fontFamily: 'var(--font-bebas)',
            fontSize: '5.5rem',
            color: 'rgba(240,236,228,0.04)',
            lineHeight: 1,
            letterSpacing: '0.04em',
            userSelect: 'none',
            pointerEvents: 'none',
          }}
        >
          {number}
        </div>

        {/* Top section */}
        <div style={{ padding: '1.5rem 1.5rem 1rem' }}>
          {/* Convention name */}
          <p style={{
            fontFamily: 'var(--font-cinzel)',
            fontSize: '0.52rem',
            letterSpacing: '0.25em',
            color: 'var(--color-text-dim)',
            textTransform: 'uppercase',
            marginBottom: '1rem',
          }}>
            Wetzlar Tattoo Convention
          </p>

          {/* Ticket label */}
          <p style={{
            fontFamily: 'var(--font-bebas)',
            fontSize: '1.4rem',
            letterSpacing: '0.1em',
            color: 'var(--color-text)',
            lineHeight: 1,
            marginBottom: '0.5rem',
          }}>
            {label}
          </p>

          {/* Day */}
          <p style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: '1.6rem',
            fontStyle: 'italic',
            color: 'var(--color-text)',
            lineHeight: 1.1,
          }}>
            {day}
          </p>

          {/* Date */}
          <p style={{
            fontFamily: 'var(--font-dm-sans)',
            fontSize: '0.72rem',
            color: 'var(--color-text-muted)',
            marginTop: '0.4rem',
            letterSpacing: '0.03em',
          }}>
            {date} 2027
          </p>
          <p style={{
            fontFamily: 'var(--font-dm-sans)',
            fontSize: '0.65rem',
            color: 'var(--color-text-dim)',
            marginTop: '0.15rem',
          }}>
            Buderus Arena Wetzlar
          </p>
        </div>

        {/* Perforation divider */}
        <div style={{ position: 'relative', margin: '0 -1px' }}>
          <div aria-hidden style={{
            position: 'absolute', left: '-1px', top: '-10px',
            width: '20px', height: '20px', borderRadius: '50%',
            backgroundColor: '#000',
          }} />
          <div style={{
            borderTop: '1px dashed rgba(240,236,228,0.12)',
            margin: '0 10px',
          }} />
          <div aria-hidden style={{
            position: 'absolute', right: '-1px', top: '-10px',
            width: '20px', height: '20px', borderRadius: '50%',
            backgroundColor: '#000',
          }} />
        </div>

        {/* Bottom section — price + CTA */}
        <div style={{ padding: '1rem 1.5rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span style={{
              fontFamily: 'var(--font-dm-sans)',
              fontSize: '0.6rem',
              color: 'var(--color-text-dim)',
              letterSpacing: '0.08em',
              display: 'block',
              marginBottom: '0.15rem',
              textTransform: 'uppercase',
            }}>Preis</span>
            <span style={{
              fontFamily: 'var(--font-bebas)',
              fontSize: '2.4rem',
              color: 'var(--color-accent)',
              lineHeight: 1,
              letterSpacing: '0.02em',
            }}>
              € {price}
            </span>
          </div>

          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            style={{
              fontFamily: 'var(--font-dm-sans)',
              fontSize: '0.65rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--color-text-muted)',
              backgroundColor: 'transparent',
              border: '1px solid rgba(240,236,228,0.15)',
              padding: '0.5rem 0.85rem',
              display: 'inline-block',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color = 'var(--color-text)'
              e.currentTarget.style.borderColor = 'rgba(240,236,228,0.35)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = 'var(--color-text-muted)'
              e.currentTarget.style.borderColor = 'rgba(240,236,228,0.15)'
            }}
          >
            Kaufen →
          </a>
        </div>

        {/* Subtle red top accent for center card */}
        {index === 1 && (
          <div aria-hidden style={{
            position: 'absolute', top: 0, left: 0, right: 0,
            height: '1px',
            background: 'linear-gradient(to right, transparent, var(--color-accent), transparent)',
          }} />
        )}
      </div>
    </motion.div>
  )
}

export function Tickets() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section
      ref={ref}
      id="tickets"
      className="relative py-28 px-6 md:px-12 overflow-hidden"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      {/* Top separator */}
      <div aria-hidden style={{
        position: 'absolute', top: 0, left: '8%', right: '8%',
        height: '1px',
        background: 'linear-gradient(to right, transparent, var(--color-border), transparent)',
      }} />

      <div className="max-w-[1100px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 flex flex-col gap-3"
        >
          <div className="flex items-center gap-3">
            <span style={{ display: 'block', width: '24px', height: '1px', backgroundColor: 'var(--color-accent)' }} />
            <span style={{ fontFamily: 'var(--font-cinzel)', fontSize: '0.62rem', letterSpacing: '0.3em', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>
              Tickets
            </span>
          </div>
          <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--color-text)', lineHeight: 1.1 }}>
            Sichere dir deinen Platz.
          </h2>
          <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.9rem', color: 'var(--color-text-muted)', maxWidth: '420px', lineHeight: 1.7 }}>
            Die 1. Convention war ausverkauft. Tickets für 2027 sichern — bevor die Schlange wieder um den Block reicht.
          </p>
        </motion.div>

        {/* Ticket stack — Desktop */}
        <div className="hidden md:flex items-end justify-center" style={{ paddingBottom: '2rem' }}>
          {TICKETS.map((t, i) => (
            <TicketCard key={i} {...t} index={i} inView={inView} />
          ))}
        </div>

        {/* Ticket stack — Mobile (vertical) */}
        <div className="md:hidden flex flex-col gap-5">
          {TICKETS.map((t, i) => (
            <TicketCard key={i} {...t} rotation={0} index={i} inView={inView} fullWidth />
          ))}
        </div>

        {/* Pretix Widget — URL in components/ui/PretixWidget.tsx eintragen */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.55, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12"
        >
          <PretixWidget />
        </motion.div>
      </div>
    </section>
  )
}
