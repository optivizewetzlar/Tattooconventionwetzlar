'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MagneticButton } from '@/components/ui/MagneticButton'

const navLinks = [
  { label: 'Erwartet dich', href: '#erwartet' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Aussteller', href: '#aussteller' },
  { label: 'Tickets', href: '#tickets' },
  { label: 'Anfahrt', href: '#anfahrt' },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-10 py-5"
        animate={{
          backgroundColor: scrolled ? 'rgba(0,0,0,0.92)' : 'rgba(0,0,0,0)',
          borderBottomColor: scrolled ? '#1a1a1a' : 'transparent',
        }}
        style={{ borderBottom: '1px solid', backdropFilter: scrolled ? 'blur(14px)' : 'none' }}
        transition={{ duration: 0.35 }}
      >
        {/* Logo */}
        <a href="#" className="flex flex-col leading-tight select-none">
          <span
            style={{
              fontFamily: 'var(--font-cinzel)',
              fontSize: '0.7rem',
              letterSpacing: '0.28em',
              color: 'var(--color-text)',
            }}
          >
            WETZLAR
          </span>
          <span
            style={{
              fontFamily: 'var(--font-cinzel)',
              fontSize: '0.52rem',
              letterSpacing: '0.18em',
              color: 'var(--color-text-muted)',
            }}
          >
            TATTOO CONVENTION
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative"
              style={{
                fontFamily: 'var(--font-dm-sans)',
                fontSize: '0.78rem',
                letterSpacing: '0.04em',
                color: 'var(--color-text-muted)',
              }}
            >
              {link.label}
              <span
                className="absolute -bottom-0.5 left-0 w-0 h-px transition-all duration-300 group-hover:w-full"
                style={{ backgroundColor: 'var(--color-accent)' }}
              />
            </a>
          ))}
        </nav>

        {/* CTA + Burger */}
        <div className="flex items-center gap-4">
          <span className="hidden md:inline-flex">
            <MagneticButton href="#tickets" variant="filled">
              Tickets kaufen
            </MagneticButton>
          </span>

          {/* Hamburger */}
          <button
            aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden relative z-[102] flex flex-col justify-center gap-[5px] p-1"
          >
            <motion.span
              className="block h-px w-6"
              style={{ backgroundColor: 'var(--color-text)' }}
              animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 7 : 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="block h-px w-6"
              style={{ backgroundColor: 'var(--color-text)' }}
              animate={{ opacity: menuOpen ? 0 : 1, scaleX: menuOpen ? 0 : 1 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="block h-px w-6"
              style={{ backgroundColor: 'var(--color-text)' }}
              animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -7 : 0 }}
              transition={{ duration: 0.3 }}
            />
          </button>
        </div>
      </motion.header>

      {/* Mobile fullscreen overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[101] flex flex-col items-center justify-center md:hidden"
            style={{ backgroundColor: 'rgba(0,0,0,0.97)' }}
            initial={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 3rem) 3rem)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at calc(100% - 3rem) 3rem)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 3rem) 3rem)' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className="flex flex-col items-center gap-10">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    fontFamily: 'var(--font-cinzel)',
                    fontSize: '1.4rem',
                    letterSpacing: '0.15em',
                    color: 'var(--color-text)',
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + navLinks.length * 0.08, duration: 0.5 }}
                className="mt-4"
              >
                <MagneticButton href="#tickets" variant="filled" onClick={() => setMenuOpen(false)}>
                  Tickets kaufen
                </MagneticButton>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
