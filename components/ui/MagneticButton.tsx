'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface MagneticButtonProps {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  variant?: 'filled' | 'ghost'
  className?: string
  type?: 'button' | 'submit'
}

const spring = { type: 'spring' as const, stiffness: 400, damping: 30 }

export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'filled',
  className = '',
  type = 'button',
}: MagneticButtonProps) {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setPos({
      x: (e.clientX - rect.left - rect.width / 2) * 0.35,
      y: (e.clientY - rect.top - rect.height / 2) * 0.35,
    })
  }

  const handleMouseLeave = () => {
    setPos({ x: 0, y: 0 })
    setHovered(false)
  }

  const baseStyle: React.CSSProperties = {
    fontFamily: 'var(--font-dm-sans)',
    fontSize: '0.8rem',
    letterSpacing: '0.1em',
    padding: '0.75rem 1.75rem',
    textTransform: 'uppercase' as const,
    transition: 'background-color 0.2s, border-color 0.2s',
    ...(variant === 'filled'
      ? {
          backgroundColor: hovered ? 'var(--color-accent-light)' : 'var(--color-accent)',
          color: '#ffffff',
          border: '1px solid transparent',
        }
      : {
          backgroundColor: 'transparent',
          color: 'var(--color-text)',
          border: `1px solid ${hovered ? 'rgba(240,236,228,0.45)' : 'rgba(240,236,228,0.18)'}`,
        }),
  }

  const motionProps = {
    animate: { x: pos.x, y: pos.y },
    transition: spring,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    onMouseEnter: () => setHovered(true),
    style: baseStyle,
    className: `inline-flex items-center justify-center ${className}`,
  }

  if (href) {
    return (
      <motion.a href={href} {...motionProps}>
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button type={type} onClick={onClick} {...motionProps}>
      {children}
    </motion.button>
  )
}
