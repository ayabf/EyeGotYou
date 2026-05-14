import LandingHero from '../components/LandingHero';
import Footer from '../components/Footer';

export function Home() {
  // Root landing page: render ONLY the new LandingHero and Footer
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-transparent">
      <LandingHero />
      <Footer />
    </main>
  );
}