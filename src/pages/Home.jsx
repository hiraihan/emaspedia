import { useSiteData } from '../context/SiteDataContext'
import Hero from './sections/Hero'
import PriceTicker from './sections/PriceTicker'
import TrustStats from './sections/TrustStats'
import PricePreview from './sections/PricePreview'
import Features from './sections/Features'
import CalculatorSection from './sections/CalculatorSection'
import AboutPreview from './sections/AboutPreview'
import TestimonialsSection from './sections/TestimonialsSection'
import BranchesSection from './sections/BranchesSection'
import ContactCTA from './sections/ContactCTA'

const HOME_SECTION_COMPONENTS = {
  hero: Hero,
  priceTicker: PriceTicker,
  trustStats: TrustStats,
  pricePreview: PricePreview,
  features: Features,
  calculator: CalculatorSection,
  aboutPreview: AboutPreview,
  testimonials: TestimonialsSection,
  branches: BranchesSection,
  contactCta: ContactCTA,
}

export default function Home() {
  const { customization } = useSiteData()
  const sections = customization.home.sections

  return (
    <>
      {sections.map((section) => {
        if (!section?.enabled) return null
        const SectionComponent = HOME_SECTION_COMPONENTS[section.id]
        if (!SectionComponent) return null
        return <SectionComponent key={section.id} />
      })}
    </>
  )
}
