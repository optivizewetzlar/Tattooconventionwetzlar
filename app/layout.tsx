import type { Metadata } from 'next'
import { Playfair_Display, Cinzel, DM_Sans, Bebas_Neue } from 'next/font/google'
import './globals.css'
import { LenisProvider } from '@/components/providers/LenisProvider'
import { GrainOverlay } from '@/components/ui/GrainOverlay'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bebas',
  display: 'swap',
})

export const metadata: Metadata = {
  title: '2. Wetzlar Tattoo Convention — 13. & 14. Februar 2027',
  description:
    'Die 2. Wetzlar Tattoo Convention in der Buderus Arena. Live-Tattoos, Wettbewerbe, Musik und mehr. Presented by MirisBodyPiercing.',
  openGraph: {
    title: '2. Wetzlar Tattoo Convention',
    description: '13. & 14. Februar 2027 · Buderus Arena Wetzlar',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="de"
      className={`${playfair.variable} ${cinzel.variable} ${dmSans.variable} ${bebasNeue.variable}`}
    >
      <body>
        <LenisProvider>
          {children}
          <GrainOverlay />
        </LenisProvider>
      </body>
    </html>
  )
}
