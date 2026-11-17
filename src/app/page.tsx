import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import SpaceSection from '@/components/SpaceSection';
import CocktailsSection from '@/components/CocktailsSection';
import MenuSheetsSection from '@/components/MenuSheetsSection';
import VisitSection from '@/components/VisitSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#120E0C] text-[#F4EFE6] relative overflow-hidden">
      {/* Floating Glassmorphic Navigation */}
      <Navbar />

      {/* Full-Bleed Editorial Hero */}
      <Hero />

      {/* "The Space" — Architectural Story */}
      <SpaceSection />

      {/* Crafted Cocktails Showcase (18 Visual Cards) */}
      <CocktailsSection />

      {/* Original Menu Cards Gallery & Interactive Zoomable Lightbox */}
      <MenuSheetsSection />

      {/* Two-Tier Editorial Visit Section */}
      <VisitSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
