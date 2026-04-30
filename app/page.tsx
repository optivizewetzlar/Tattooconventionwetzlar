import { Navigation } from '@/components/sections/Navigation'
import { Hero } from '@/components/sections/Hero'
import { VideoSection } from '@/components/sections/VideoSection'
import { WasErwartet } from '@/components/sections/WasErwartet'
import { Gallery } from '@/components/sections/Gallery'
import { Aussteller } from '@/components/sections/Aussteller'
import { Tickets } from '@/components/sections/Tickets'
import { Location } from '@/components/sections/Location'
import { Footer } from '@/components/sections/Footer'

export default function Home() {
  return (
    <>
      <Navigation />
      <Hero />
      <VideoSection />
      <WasErwartet />
      <Gallery />
      <Aussteller />
      <Tickets />
      <Location />
      <Footer />
    </>
  )
}
