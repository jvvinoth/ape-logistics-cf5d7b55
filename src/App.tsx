import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import HowItWorksSection from './components/HowItWorksSection';
import WhyUsSection from './components/WhyUsSection';
import CaseExamplesSection from './components/CaseExamplesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <HowItWorksSection />
        <WhyUsSection />
        <CaseExamplesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
