import { Hero } from '@/components/home/Hero'
import { FeaturedProperties } from '@/components/home/FeaturedProperties'
import { LocalitiesSection } from '@/components/home/LocalitiesSection'
import { SellSection } from '@/components/home/SellSection'
import { AboutSection } from '@/components/home/AboutSection'
import { ContactSection } from '@/components/home/ContactSection'

export function Home() {
  return (
    <>
      <Hero />
      <FeaturedProperties />
      <LocalitiesSection />
      <SellSection />
      <AboutSection />
      <ContactSection />
    </>
  )
}
