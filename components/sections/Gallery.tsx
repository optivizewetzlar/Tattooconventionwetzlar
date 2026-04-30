'use client'

import { useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import { MagneticButton } from '@/components/ui/MagneticButton'

const IMAGES = [
  { src: '/Gallery/skeleton-booth.jpeg', alt: 'Skelett auf dem Thron — ikonischstes Bild der Convention' },
  { src: '/Gallery/queue-outside.jpeg', alt: 'Schlange vor der Buderus Arena — ausverkauft' },
  { src: '/Gallery/visitor-tattooed-beard.jpeg', alt: 'Besucher mit vollem Sleeve, lachend' },
  { src: '/Gallery/extreme-modification.jpeg', alt: 'Extreme Body Modification — Portrait' },
  { src: '/Gallery/tattooist-tattoo-detail.jpeg', alt: 'Fertiges Tattoo Nahaufnahme — Artist mit Thumbs Up' },
  { src: '/Gallery/hero-tattooing-1.jpeg', alt: 'Artist beim Tätowieren, warmes Licht, Mandala-Backdrop' },
  // Mehr-ansehen:
  { src: '/Gallery/artist-neon-sign.jpeg', alt: 'Atelier Steiner — Neon-Schild und Artist' },
  { src: '/Gallery/artist-woman-tattoo.jpeg', alt: 'Female Artist beim Tätowieren, pink lighting' },
  { src: '/Gallery/dj-banner.jpeg', alt: 'DJ auf der Bühne, Buderus Arena Banner' },
  { src: '/Gallery/flash-sheets.jpeg', alt: 'Flash Sheets auf dem Tisch' },
  { src: '/Gallery/hall-overview-1.jpeg', alt: 'Convention-Halle von oben — die Größe der Veranstaltung' },
  { src: '/Gallery/tattooist-duo.jpeg', alt: 'Zwei Artists am Japanese Leg Piece' },
  { src: '/Gallery/tattooist-arm.jpeg', alt: 'Geometric Tattoo in Progress' },
  { src: '/Gallery/tattooist-back-piece.jpeg', alt: 'Back Piece in Progress, Gießen-Stand' },
  { src: '/Gallery/tattooist-chest.jpeg', alt: 'Artist mit roter Cap, Emir-Stand' },
  { src: '/Gallery/tattooist-close-1.jpeg', alt: 'Artist Close-up' },
  { src: '/Gallery/tattooist-close-2.jpeg', alt: 'Artist mit rosa Handschuhen' },
  { src: '/Gallery/tattooist-close-3.jpeg', alt: 'Brown Ardie — Artist Portrait' },
  { src: '/Gallery/tattooist-close-4.jpeg', alt: 'Atelier Suner — Female Artist' },
  { src: '/Gallery/tattooist-working-1.jpeg', alt: 'Artist Working, schwarzer Hintergrund' },
  { src: '/Gallery/tattooist-working-2.jpeg', alt: 'Artist Working — zweites Setup' },
  { src: '/Gallery/entrance-banner.jpeg', alt: 'Eingang Buderus Arena mit Convention-Banner' },
  { src: '/Gallery/miri-organizer.jpeg', alt: 'Miri — Veranstalterin der Convention' },
]

const FEATURED = IMAGES.slice(0, 6)
const MORE = IMAGES.slice(6)

// ── Lightbox ─────────────────────────────────────────────────────────────────
function Lightbox({
  index,
  onClose,
}: {
  index: number
  onClose: () => void
}) {
  const [current, setCurrent] = useState(index)
  const total = IMAGES.length
  const img = IMAGES[current]

  const prev = () => setCurrent((c) => (c - 1 + total) % total)
  const next = () => setCurrent((c) => (c + 1) % total)

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={onClose}
      style={{ backgroundColor: 'rgba(0,0,0,0.95)', backdropFilter: 'blur(12px)' }}
    >
      {/* Image */}
      <AnimatePresence mode="wait">
        <motion.img
          key={current}
          src={img.src}
          alt={img.alt}
          initial={{ opacity: 0, scale: 0.92, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.95, x: -20 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          style={{
            maxWidth: '100%',
            maxHeight: '88vh',
            objectFit: 'contain',
            boxShadow: '0 40px 120px rgba(196,30,58,0.18)',
          }}
        />
      </AnimatePresence>

      {/* Prev */}
      <button
        onClick={(e) => { e.stopPropagation(); prev() }}
        aria-label="Vorheriges Bild"
        className="fixed left-4 top-1/2 -translate-y-1/2 flex items-center justify-center"
        style={{
          width: '44px', height: '44px',
          border: '1px solid rgba(240,236,228,0.15)',
          backgroundColor: 'rgba(0,0,0,0.7)',
          color: 'var(--color-text-muted)',
          fontSize: '1.1rem',
        }}
      >
        ‹
      </button>

      {/* Next */}
      <button
        onClick={(e) => { e.stopPropagation(); next() }}
        aria-label="Nächstes Bild"
        className="fixed right-4 top-1/2 -translate-y-1/2 flex items-center justify-center"
        style={{
          width: '44px', height: '44px',
          border: '1px solid rgba(240,236,228,0.15)',
          backgroundColor: 'rgba(0,0,0,0.7)',
          color: 'var(--color-text-muted)',
          fontSize: '1.1rem',
        }}
      >
        ›
      </button>

      {/* Close */}
      <button
        onClick={onClose}
        aria-label="Schließen"
        className="fixed top-5 right-5 flex items-center justify-center"
        style={{
          width: '40px', height: '40px',
          border: '1px solid rgba(240,236,228,0.15)',
          backgroundColor: 'rgba(0,0,0,0.7)',
          color: 'var(--color-text-muted)',
          fontSize: '1rem',
        }}
      >
        ✕
      </button>

      {/* Counter + caption */}
      <div
        className="fixed bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        style={{ pointerEvents: 'none' }}
      >
        <span style={{ fontFamily: 'var(--font-bebas)', fontSize: '0.9rem', letterSpacing: '0.15em', color: 'var(--color-text-dim)' }}>
          {current + 1} / {total}
        </span>
        <span style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.7rem', color: 'var(--color-text-dim)', maxWidth: '80vw', textAlign: 'center' }}>
          {img.alt}
        </span>
      </div>
    </motion.div>
  )
}

// ── Accordion item (desktop) ──────────────────────────────────────────────────
function AccordionItem({
  image,
  index,
  isHovered,
  anyHovered,
  onHover,
  onLeave,
  onClick,
}: {
  image: typeof IMAGES[0]
  index: number
  isHovered: boolean
  anyHovered: boolean
  onHover: () => void
  onLeave: () => void
  onClick: () => void
}) {
  return (
    <motion.div
      className="relative overflow-hidden cursor-pointer flex-shrink-0"
      animate={{ flex: isHovered ? 3.5 : anyHovered ? 0.6 : 1 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={onClick}
      style={{ minWidth: 0 }}
    >
      <img
        src={image.src}
        alt={image.alt}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', userSelect: 'none' }}
      />

      {/* Darkening overlay when not hovered */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: anyHovered && !isHovered ? 0.55 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ backgroundColor: '#000' }}
      />

      {/* Red bottom gradient on hover */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ background: 'linear-gradient(to top, rgba(196,30,58,0.5) 0%, transparent 55%)' }}
      />

      {/* Caption on hover */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 p-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
        transition={{ duration: 0.3, delay: isHovered ? 0.1 : 0 }}
      >
        <p style={{
          fontFamily: 'var(--font-dm-sans)',
          fontSize: '0.75rem',
          color: 'rgba(240,236,228,0.85)',
          lineHeight: 1.4,
        }}>
          {image.alt}
        </p>
      </motion.div>

      {/* Red border flash */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        style={{ border: '1px solid rgba(196,30,58,0.5)' }}
      />
    </motion.div>
  )
}

// ── Masonry item (for "Mehr ansehen" grid) ────────────────────────────────────
function MasonryItem({
  image,
  index,
  globalIndex,
  onClick,
}: {
  image: typeof IMAGES[0]
  index: number
  globalIndex: number
  onClick: () => void
}) {
  const [hovered, setHovered] = useState(false)
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)
  const rotateXRaw = useTransform(mouseY, [0, 1], [6, -6])
  const rotateYRaw = useTransform(mouseX, [0, 1], [-6, 6])
  const rotateX = useSpring(rotateXRaw, { stiffness: 200, damping: 28 })
  const rotateY = useSpring(rotateYRaw, { stiffness: 200, damping: 28 })

  return (
    <motion.div
      className="mb-3 break-inside-avoid"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ delay: index * 0.04, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: '800px' }}
    >
      <motion.div
        style={{
          rotateX: hovered ? rotateX : 0,
          rotateY: hovered ? rotateY : 0,
          transformStyle: 'preserve-3d',
          position: 'relative',
          overflow: 'hidden',
          cursor: 'pointer',
        }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          mouseX.set((e.clientX - rect.left) / rect.width)
          mouseY.set((e.clientY - rect.top) / rect.height)
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setHovered(false); mouseX.set(0.5); mouseY.set(0.5) }}
        onClick={onClick}
        whileHover={{ scale: 1.015 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <img src={image.src} alt={image.alt} loading="lazy" style={{ width: '100%', display: 'block', userSelect: 'none' }} />
        <motion.div
          style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(196,30,58,0.35), transparent 60%)', pointerEvents: 'none' }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.22 }}
        />
        <motion.div
          style={{ position: 'absolute', inset: 0, border: '1px solid rgba(196,30,58,0.5)', pointerEvents: 'none' }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>
    </motion.div>
  )
}

// ── Gallery section ───────────────────────────────────────────────────────────
export function Gallery() {
  const [hovered, setHovered] = useState<number | null>(null)
  const [showMore, setShowMore] = useState(false)
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const inView = useInView(headerRef, { once: true, amount: 0.5 })

  return (
    <>
      <section
        id="galerie"
        className="relative py-24 px-6 md:px-12"
        style={{ backgroundColor: 'var(--color-bg)' }}
      >
        {/* Top separator */}
        <div aria-hidden style={{
          position: 'absolute', top: 0, left: '8%', right: '8%',
          height: '1px',
          background: 'linear-gradient(to right, transparent, var(--color-border), transparent)',
        }} />

        {/* Header */}
        <div ref={headerRef} className="max-w-[1200px] mx-auto mb-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8"
          >
            <p style={{ fontFamily: 'var(--font-bebas)', fontSize: 'clamp(1.4rem, 3.5vw, 2.2rem)', letterSpacing: '0.12em', color: 'var(--color-text-muted)' }}>
              <span style={{ color: 'var(--color-text)' }}>292</span> Artists ·{' '}
              <span style={{ color: 'var(--color-text)' }}>2</span> Tage ·{' '}
              <span style={{ color: 'var(--color-text)' }}>1</span> Stadt
            </p>
            <div className="flex items-center gap-3">
              <span style={{ display: 'block', width: '24px', height: '1px', backgroundColor: 'var(--color-accent)' }} />
              <span style={{ fontFamily: 'var(--font-cinzel)', fontSize: '0.62rem', letterSpacing: '0.28em', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>
                Galerie
              </span>
            </div>
          </motion.div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ height: '1px', backgroundColor: 'var(--color-border)', transformOrigin: 'left', marginBottom: '2.5rem' }}
          />
        </div>

        {/* ── Horizontal Accordion (desktop) / Grid (mobile) ───────── */}
        <div className="max-w-[1200px] mx-auto">

          {/* Desktop accordion */}
          <motion.div
            className="hidden md:flex gap-1.5 overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            style={{ height: '480px' }}
          >
            {FEATURED.map((img, idx) => (
              <AccordionItem
                key={img.src}
                image={img}
                index={idx}
                isHovered={hovered === idx}
                anyHovered={hovered !== null}
                onHover={() => setHovered(idx)}
                onLeave={() => setHovered(null)}
                onClick={() => setLightboxIdx(idx)}
              />
            ))}
          </motion.div>

          {/* Mobile 2-col grid */}
          <div className="md:hidden" style={{ columns: 2, columnGap: '0.5rem' }}>
            {FEATURED.map((img, idx) => (
              <MasonryItem
                key={img.src}
                image={img}
                index={idx}
                globalIndex={idx}
                onClick={() => setLightboxIdx(idx)}
              />
            ))}
          </div>

          {/* ── Mehr ansehen button ───────────────────────────────── */}
          <motion.div
            className="flex flex-col items-center gap-4 mt-10"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <MagneticButton
              variant="ghost"
              onClick={() => setShowMore((v) => !v)}
            >
              <motion.span
                animate={{ rotate: showMore ? 180 : 0 }}
                transition={{ duration: 0.35 }}
                style={{ display: 'inline-block', marginRight: '0.5rem', fontSize: '0.7rem' }}
              >
                ↓
              </motion.span>
              {showMore
                ? 'Weniger anzeigen'
                : `Mehr ansehen — ${MORE.length} weitere Bilder`}
            </MagneticButton>

            {/* Count hint */}
            {!showMore && (
              <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.68rem', color: 'var(--color-text-dim)', letterSpacing: '0.04em' }}>
                {MORE.length} Aufnahmen aus der 1. Convention
              </p>
            )}
          </motion.div>

          {/* ── Expandable masonry ────────────────────────────────── */}
          <AnimatePresence>
            {showMore && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ overflow: 'hidden' }}
              >
                <style>{`
                  @media (min-width: 640px) { .more-masonry { columns: 2; } }
                  @media (min-width: 1024px) { .more-masonry { columns: 3; } }
                `}</style>
                <div className="more-masonry pt-8" style={{ columnGap: '0.75rem' }}>
                  {MORE.map((img, i) => (
                    <MasonryItem
                      key={img.src}
                      image={img}
                      index={i}
                      globalIndex={FEATURED.length + i}
                      onClick={() => setLightboxIdx(FEATURED.length + i)}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <Lightbox index={lightboxIdx} onClose={() => setLightboxIdx(null)} />
        )}
      </AnimatePresence>
    </>
  )
}
