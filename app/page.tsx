import { Hero } from '@/components/home/hero'
import { Marquee } from '@/components/home/marquee'
import { Invite } from '@/components/home/invite'
import { Videos } from '@/components/home/videos'
import { Mission } from '@/components/home/mission'
import { Moments } from '@/components/home/moments'
import { Stats } from '@/components/home/stats'
import { Support } from '@/components/home/support'
import { VenueMap } from '@/components/venue-map'
import { Contact } from '@/components/home/contact'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Invite />
      <Videos />
      <Mission />
      <Moments />
      <Stats />
      <Support />
      <VenueMap />
      <Contact />
    </>
  )
}
