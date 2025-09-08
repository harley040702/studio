import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero-section';
import DestinationsSection from '@/components/sections/destinations-section';
import ExpeditionsSection from '@/components/sections/expeditions-section';
import AboutSection from '@/components/sections/about-section';

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <DestinationsSection />
        <ExpeditionsSection />
        <AboutSection />
      </main>
      <Footer />
    </>
  );
}
