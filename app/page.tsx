// app/page.tsx
import { Suspense } from 'react';
import Hero from './components/Hero';
import TrendingStrip from './components/TrendingStrip';
import InsightsGrid from './components/InsightsGrid';
import PhaseCarousel from './components/PhaseCarousel';
import ServicesStrip from './components/ServicesStrip';
import CaseStudies from './components/CaseStudies';
import Newsletter from './components/Newsletter';
import ContactSection from './components/ContactSection';

export default function HomePage() {
  return (
    <Suspense fallback={<div className="h-screen bg-slate-950" />}>
      <Hero />
      <TrendingStrip />
      <InsightsGrid />
      <PhaseCarousel />
      <ServicesStrip />
      <CaseStudies />
      <Newsletter />
      <ContactSection />
    </Suspense>
  );
}
