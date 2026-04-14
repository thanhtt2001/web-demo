import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import IndustrySection from './components/IndustrySection';
import FeatureSection from './components/FeatureSection';
import DemoSection from './components/DemoSection';
import TemplateSection from './components/TemplateSection';
import PricingSection from './components/PricingSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <IndustrySection />
        <FeatureSection />
        <DemoSection />
        <TemplateSection />
        <PricingSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
