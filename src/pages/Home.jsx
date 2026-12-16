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

export default function Home() {
  return (
    <>
      <Hero />
      <PriceTicker />
      <TrustStats />
      <PricePreview />
      <Features />
      <CalculatorSection />
      <AboutPreview />
      <TestimonialsSection />
      <BranchesSection />
      <ContactCTA />
    </>
  )
}
