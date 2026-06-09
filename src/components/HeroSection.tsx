import React from 'react';
import { Truck, Warehouse, Package, Globe, TrendingUp, Shield } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const HeroSection: React.FC = () => {
  const { hero } = siteContent;

  const icons = [
    { Icon: Truck, label: 'Transportation' },
    { Icon: Warehouse, label: 'Warehousing' },
    { Icon: Package, label: 'Fulfillment' },
    { Icon: Globe, label: 'Global reach' },
    { Icon: TrendingUp, label: 'Growth' },
    { Icon: Shield, label: 'Reliability' },
  ];

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <section id="hero" className="relative bg-background pt-32 pb-20 md:pb-28 overflow-hidden">
      {/* Subtle geometric pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `
          linear-gradient(to right, #1A4D2E 1px, transparent 1px),
          linear-gradient(to bottom, #1A4D2E 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px'
      }}></div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left column - Content */}
          <div className="lg:col-span-3">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary leading-tight mb-6">
              {hero.headline.line1}
              <br />
              {hero.headline.line2}
            </h1>
            
            <p className="text-xl md:text-2xl text-text-muted mb-10 max-w-2xl leading-relaxed">
              {hero.subtext}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={hero.cta.primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-accent text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-accent-dark transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02]"
              >
                {hero.cta.primary}
              </a>
              <a
                href={hero.cta.secondaryUrl}
                onClick={(e) => handleCtaClick(e, hero.cta.secondaryUrl)}
                className="inline-flex items-center justify-center border-2 border-primary text-primary px-8 py-4 rounded-full text-lg font-medium hover:bg-primary hover:text-white transition-all duration-200"
              >
                {hero.cta.secondary}
              </a>
            </div>
          </div>

          {/* Right column - Icon grid */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              {icons.map(({ Icon, label }, index) => (
                <div
                  key={label}
                  className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.05] flex items-center justify-center"
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <Icon className="text-secondary" size={48} strokeWidth={1.5} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
