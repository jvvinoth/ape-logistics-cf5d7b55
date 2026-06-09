import React, { useEffect, useRef, useState } from 'react';
import { Eye, Boxes, Headphones, Globe2, Monitor, Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Eye,
  Boxes,
  Headphones,
  Globe2,
  Monitor,
};

const WhyUsSection: React.FC = () => {
  const { whyUs } = siteContent;
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const PlatformIcon = iconMap[whyUs.platform.icon as keyof typeof iconMap];

  return (
    <section id="why-us" ref={sectionRef} className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wide text-secondary font-semibold mb-3">
            {whyUs.eyebrow}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            {whyUs.heading}
          </h2>
          <p className="text-lg md:text-xl text-text-muted max-w-3xl mx-auto">
            {whyUs.subtext}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left column - Benefit cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {whyUs.benefits.map((benefit, index) => {
              const Icon = iconMap[benefit.icon as keyof typeof iconMap];

              return (
                <div
                  key={benefit.heading}
                  className="bg-background rounded-xl p-6 hover:shadow-lg transition-all duration-300"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                    transition: `opacity 0.5s ease ${index * 100}ms, transform 0.5s ease ${index * 100}ms`,
                  }}
                >
                  <div className="mb-4">
                    <Icon className="text-accent" size={40} strokeWidth={1.5} />
                  </div>
                  <h4 className="text-xl font-semibold text-primary mb-3">
                    {benefit.heading}
                  </h4>
                  <p className="text-text-muted leading-relaxed">
                    {benefit.body}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right column - Platform highlight */}
          <div
            className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-8 lg:p-10 text-white shadow-xl"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateX(0)' : 'translateX(20px)',
              transition: 'opacity 0.6s ease 0.3s, transform 0.6s ease 0.3s',
            }}
          >
            <div className="mb-6">
              <PlatformIcon size={80} strokeWidth={1.5} className="text-white opacity-90" />
            </div>
            <h3 className="text-3xl font-bold mb-4">
              {whyUs.platform.heading}
            </h3>
            <p className="text-lg mb-6 text-white/90 leading-relaxed">
              {whyUs.platform.body}
            </p>
            <ul className="space-y-3">
              {whyUs.platform.features.map((feature) => (
                <li key={feature} className="flex items-start">
                  <Check className="text-accent mr-3 flex-shrink-0 mt-0.5" size={20} strokeWidth={2.5} />
                  <span className="text-white/95">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
