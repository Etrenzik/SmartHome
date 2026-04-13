import type { Metadata } from 'next'
import HeroSection from '@/components/home/HeroSection'
import ServicesSection from '@/components/home/ServicesSection'
import StatsSection from '@/components/home/StatsSection'
import ProductsPreview from '@/components/home/ProductsPreview'
import WhyEtrenzik from '@/components/home/WhyEtrenzik'
import EnergySection from '@/components/home/EnergySection'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import CTASection from '@/components/home/CTASection'
import SmartHomeSection from '@/components/home/SmartHomeSection'

export const metadata: Metadata = {
  title: 'Etrenzik — #1 Wholesale LED Lighting Supply | Norcross, GA',
  description:
    'Save 60–80% on energy bills with DLC Premium LED lighting. In-stock inventory in Norcross GA. Commercial, industrial, outdoor, EV charging, smart controls. Free energy audit.',
  alternates: { canonical: 'https://etrenzik.com' },
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <ProductsPreview />
      <EnergySection />
      <SmartHomeSection />
      <WhyEtrenzik />
      <TestimonialsSection />
      <CTASection />
    </>
  )
}
