'use client'

import { useEffect, useState } from 'react'
import Particles, { initParticlesEngine } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
import type { ISourceOptions } from '@tsparticles/engine'

const options: ISourceOptions = {
  fullScreen: { enable: false },
  background: { color: { value: 'transparent' } },
  fpsLimit: 60,
  particles: {
    number: { value: 18, density: { enable: false } },
    color: { value: ['#c41e3a', '#e8274d', '#8b1528', '#a01830'] },
    shape: { type: 'circle' },
    opacity: {
      value: { min: 0.08, max: 0.22 },
      animation: { enable: true, speed: 0.4, sync: false },
    },
    size: {
      value: { min: 3, max: 7 },
    },
    move: {
      enable: true,
      direction: 'bottom',
      speed: { min: 0.6, max: 1.8 },
      random: true,
      straight: false,
      outModes: { default: 'out', top: 'none' },
      warp: false,
    },
    wobble: {
      enable: true,
      distance: 12,
      speed: { min: 3, max: 7 },
    },
    tilt: {
      enable: true,
      value: { min: 0, max: 60 },
      direction: 'random',
      animation: { enable: true, speed: 8, sync: false },
    },
    rotate: {
      value: { min: 0, max: 360 },
      direction: 'random',
      animation: { enable: true, speed: { min: 4, max: 12 }, sync: false },
    },
    roll: {
      enable: true,
      speed: { min: 3, max: 8 },
      darken: { enable: true, value: 30 },
    },
  },
  detectRetina: true,
  interactivity: { events: {} },
}

export function RosePetals() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine)
    }).then(() => setReady(true))
  }, [])

  if (!ready) return null

  return (
    <Particles
      id="rose-petals"
      options={options}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 2,
      }}
    />
  )
}
