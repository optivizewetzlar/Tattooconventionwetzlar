'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CountdownTimer } from '@/components/ui/CountdownTimer'
import { MagneticButton } from '@/components/ui/MagneticButton'

const RosePetals = dynamic(() => import('./RosePetals').then(m => ({ default: m.RosePetals })), { ssr: false })

gsap.registerPlugin(ScrollTrigger)

// ── ScrambleText hook ─────────────────────────────────────────────────────────
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ·—#@!%'

function useScramble(text: string, enabled: boolean, speed = 28) {
  const [display, setDisplay] = useState(() => text.split('').map(() => ' ').join(''))

  useEffect(() => {
    if (!enabled) return
    let iteration = 0
    const total = text.length * 5

    const id = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, i) => {
            if (char === ' ') return ' '
            if (i < Math.floor(iteration / 5)) return char
            return CHARS[Math.floor(Math.random() * CHARS.length)]
          })
          .join('')
      )
      iteration++
      if (iteration > total) clearInterval(id)
    }, speed)

    return () => clearInterval(id)
  }, [text, enabled, speed])

  return display
}

// ── SplitText (manual) ────────────────────────────────────────────────────────
const letterVariants = {
  hidden: { y: 80, opacity: 0, rotateX: -70 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    rotateX: 0,
    transition: { delay: i * 0.06, duration: 0.75, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  }),
}

function SplitTitle({ text, animate }: { text: string; animate: boolean }) {
  return (
    <div
      style={{
        fontFamily: 'var(--font-playfair)',
        fontSize: 'clamp(2.4rem, 10vw, 9.5rem)',
        lineHeight: 0.9,
        color: 'var(--color-text)',
        perspective: '600px',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
      }}
      aria-label={text}
    >
      {text.split('').map((letter, i) => (
        <motion.span
          key={i}
          custom={i}
          variants={letterVariants}
          initial="hidden"
          animate={animate ? 'visible' : 'hidden'}
          style={{ display: 'inline-block', willChange: 'transform' }}
        >
          {letter}
        </motion.span>
      ))}
    </div>
  )
}

// ── Hero ──────────────────────────────────────────────────────────────────────
export function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const posterRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const inView = useInView(headlineRef, { once: true, amount: 0.3 })
  const scrambled = useScramble('MIRISBODYPIERCING PRESENTS', inView)

  // GSAP Parallax — poster floats up slowly on scroll
  useEffect(() => {
    if (!posterRef.current || !containerRef.current) return

    const ctx = gsap.context(() => {
      gsap.to(posterRef.current, {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden flex items-center"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      {/* Radial glow behind poster */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 65% at 72% 55%, rgba(139,21,40,0.18) 0%, transparent 70%)',
          zIndex: 1,
        }}
      />

      {/* Rose petals */}
      <RosePetals />

      {/* Mobile poster — top-right, blends into black bg */}
      <motion.img
        src="/convention-character.png"
        alt=""
        aria-hidden="true"
        className="md:hidden absolute pointer-events-none"
        initial={{ opacity: 0, x: 20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: 0.3, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        style={{
          bottom: '0',
          right: '-4%',
          width: '55vw',
          maxWidth: '240px',
          mixBlendMode: 'screen',
          opacity: 0.7,
          filter: 'drop-shadow(0 0 48px rgba(196,30,58,0.35))',
          clipPath: 'inset(0 0 0 8px)',
          zIndex: 2,
        }}
      />

      {/* Content grid */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-8 md:items-center pt-28 pb-20">

        {/* ── Left: Headline stack ─────────────────────────────────── */}
        <div ref={headlineRef} className="flex flex-col gap-5 w-full md:max-w-2xl">

          {/* Scramble label */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            style={{
              fontFamily: 'var(--font-cinzel)',
              fontSize: 'clamp(0.48rem, 1.6vw, 0.68rem)',
              letterSpacing: 'clamp(0.12em, 0.8vw, 0.35em)',
              color: 'var(--color-text-muted)',
              overflow: 'hidden',
              whiteSpace: 'nowrap',
              textOverflow: 'ellipsis',
            }}
          >
            {scrambled}
          </motion.p>

          {/* WETZLAR — split letter animation */}
          <SplitTitle text="WETZLAR" animate={inView} />

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.55, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-playfair)',
              fontSize: 'clamp(1.4rem, 3.5vw, 2.4rem)',
              fontStyle: 'italic',
              color: 'var(--color-accent)',
              lineHeight: 1.1,
            }}
          >
            2. Tattoo Convention
          </motion.p>

          {/* Date + Venue */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.68, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-1"
          >
            <span
              style={{
                fontFamily: 'var(--font-bebas)',
                fontSize: 'clamp(1.1rem, 2.5vw, 1.6rem)',
                letterSpacing: '0.12em',
                color: 'var(--color-text-muted)',
              }}
            >
              13. &amp; 14. Februar 2027
            </span>
            <span
              style={{
                fontFamily: 'var(--font-dm-sans)',
                fontSize: '0.85rem',
                color: 'var(--color-text-dim)',
                letterSpacing: '0.04em',
              }}
            >
              Buderus Arena Wetzlar
            </span>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={inView ? { scaleX: 1, opacity: 1 } : {}}
            transition={{ delay: 0.78, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{
              height: '1px',
              backgroundColor: 'var(--color-border)',
              transformOrigin: 'left',
              maxWidth: '320px',
            }}
          />

          {/* Countdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.88, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <CountdownTimer />
          </motion.div>

          {/* CTAs */}
          <motion.div
            className="flex items-center gap-4 flex-wrap"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.0, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <MagneticButton href="#tickets" variant="filled">
              Tickets kaufen
            </MagneticButton>
            <MagneticButton href="#aussteller" variant="ghost">
              Aussteller werden
            </MagneticButton>
          </motion.div>
        </div>

        {/* ── Right: Floating Poster ───────────────────────────────── */}
        <div
          ref={posterRef}
          className="hidden md:flex items-center justify-center"
          style={{
            width: 'clamp(340px, 35vw, 520px)',
            position: 'relative',
            willChange: 'transform',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 40 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ delay: 0.25, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: 'relative', width: '100%' }}
          >
            {/* Soft glow under poster */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                bottom: '-8%',
                left: '10%',
                right: '10%',
                height: '40%',
                background: 'radial-gradient(ellipse, rgba(196,30,58,0.25) 0%, transparent 70%)',
                filter: 'blur(24px)',
                zIndex: 0,
              }}
            />
            <Image
              src="/convention-poster-nobg.png"
              alt="2. Wetzlar Tattoo Convention — MirisBodyPiercing"
              width={520}
              height={740}
              priority
              quality={90}
              style={{
                width: '100%',
                height: 'auto',
                objectFit: 'contain',
                position: 'relative',
                zIndex: 1,
                filter: 'drop-shadow(0 20px 60px rgba(196,30,58,0.2))',
                maskImage: 'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 3%, black 97%, transparent 100%)',
                maskComposite: 'intersect',
                WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 3%, black 97%, transparent 100%)',
                WebkitMaskComposite: 'destination-in',
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        style={{ zIndex: 10 }}
      >
        <span
          style={{
            fontFamily: 'var(--font-dm-sans)',
            fontSize: '0.6rem',
            letterSpacing: '0.2em',
            color: 'var(--color-text-dim)',
            textTransform: 'uppercase',
          }}
        >
          scroll
        </span>
        <motion.div
          style={{
            width: '1px',
            height: '40px',
            backgroundColor: 'var(--color-accent)',
            opacity: 0.5,
          }}
          animate={{ scaleY: [1, 0.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
