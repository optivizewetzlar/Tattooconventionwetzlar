'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const TARGET = new Date('2027-02-13T00:00:00')

function getDiff() {
  const diff = TARGET.getTime() - Date.now()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function CountUnit({ value, label }: { value: number; label: string }) {
  const display = String(value).padStart(2, '0')

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        style={{
          border: '1px solid var(--color-border)',
          backgroundColor: 'var(--color-bg-raised)',
          width: 'clamp(54px, 18vw, 72px)',
          padding: '0.4rem 0',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '50%',
            left: 0,
            right: 0,
            height: '1px',
            backgroundColor: 'var(--color-border)',
            opacity: 0.4,
          }}
        />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={display}
            style={{
              fontFamily: 'var(--font-bebas)',
              fontSize: 'clamp(1.5rem, 6.5vw, 2.8rem)',
              lineHeight: 1,
              color: 'var(--color-text)',
              display: 'block',
              position: 'relative',
            }}
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {display}
          </motion.span>
        </AnimatePresence>
      </div>
      <span
        style={{
          fontFamily: 'var(--font-dm-sans)',
          fontSize: 'clamp(0.48rem, 1.8vw, 0.6rem)',
          letterSpacing: '0.12em',
          color: 'var(--color-text-dim)',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </span>
    </div>
  )
}

function Separator() {
  return (
    <span
      style={{
        fontFamily: 'var(--font-bebas)',
        fontSize: 'clamp(1.4rem, 5vw, 2rem)',
        color: 'var(--color-accent)',
        lineHeight: 1,
        paddingBottom: '1.4rem',
        opacity: 0.7,
        flexShrink: 0,
      }}
    >
      :
    </span>
  )
}

export function CountdownTimer() {
  const [time, setTime] = useState(getDiff)

  useEffect(() => {
    const id = setInterval(() => setTime(getDiff()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-end',
        gap: 'clamp(4px, 1.5vw, 8px)',
      }}
    >
      <CountUnit value={time.days} label="Tage" />
      <Separator />
      <CountUnit value={time.hours} label="Std" />
      <Separator />
      <CountUnit value={time.minutes} label="Min" />
      <Separator />
      <CountUnit value={time.seconds} label="Sek" />
    </div>
  )
}
