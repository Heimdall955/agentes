import { Navbar, Hero, Features } from './components/HeaderSections';
import { Catalog, TargetAudience, HowItWorks } from './components/MiddleSections';
import { Pricing, FAQ, FinalCTA, Footer } from './components/FooterSections';

export default function App() {
  return (
    <div className="min-h-screen bg-[#111418] text-white font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <TargetAudience />
        <Catalog />
        <HowItWorks />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

