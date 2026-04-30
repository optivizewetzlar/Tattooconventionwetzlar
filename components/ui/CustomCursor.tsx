'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springConfig = { damping: 28, stiffness: 600, mass: 0.5 }
  const x = useSpring(cursorX, springConfig)
  const y = useSpring(cursorY, springConfig)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!isVisible) setIsVisible(true)
    }

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      setIsHovering(!!target.closest('a, button, [role="button"], [data-cursor-hover]'))
    }

    const onLeave = () => setIsVisible(false)
    const onEnter = () => setIsVisible(true)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    document.documentElement.addEventListener('mouseleave', onLeave)
    document.documentElement.addEventListener('mouseenter', onEnter)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.documentElement.removeEventListener('mouseenter', onEnter)
    }
  }, [cursorX, cursorY, isVisible])

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[10000] pointer-events-none"
      style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.15 }}
    >
      <motion.div
        className="relative flex items-center justify-center rounded-full bg-[var(--color-accent)]"
        animate={{
          width: isHovering ? 52 : 10,
          height: isHovering ? 52 : 10,
        }}
        transition={{ type: 'spring', damping: 22, stiffness: 450 }}
      >
        <AnimatePresence>
          {isHovering && (
            <motion.span
              className="absolute text-white font-bold uppercase tracking-widest select-none"
              style={{ fontSize: '8px', letterSpacing: '0.12em' }}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.15 }}
            >
              klicken
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Outer ring */}
      <motion.div
        className="absolute inset-0 rounded-full border border-[var(--color-accent)]"
        style={{ translateX: '-50%', translateY: '-50%', left: '50%', top: '50%' }}
        animate={{
          width: isHovering ? 68 : 24,
          height: isHovering ? 68 : 24,
          opacity: isHovering ? 0.4 : 0.6,
        }}
        transition={{ type: 'spring', damping: 22, stiffness: 350 }}
      />
    </motion.div>
  )
}
