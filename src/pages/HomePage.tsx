import { HomeHero } from '../components/HomeHero'
import { PawprintTrail } from '../components/PawprintTrail'
import { AboutQuality } from '../components/home/AboutQuality'
import { BrandMarquee } from '../components/home/BrandMarquee'
import { BusinessUnits } from '../components/home/BusinessUnits'
import { HistoryTimeline } from '../components/home/HistoryTimeline'
import { Location } from '../components/home/Location'
import { ContactSection } from '../components/home/ContactSection'

export function HomePage() {
  return (
    <>
      <HomeHero />
      {/* Empty band between Hero and Nosotros where the paw trail walks */}
      <PawprintTrail />
      <AboutQuality />
      <BrandMarquee />
      <BusinessUnits />
      {/* Sand → hueso blend between Unidades and Historia; the paws walk back right to left */}
      <PawprintTrail direction="rtl" className="bg-gradient-to-b from-[#E6DCCB] to-hueso" />
      <HistoryTimeline />
      <Location />
      <ContactSection />
    </>
  )
}
