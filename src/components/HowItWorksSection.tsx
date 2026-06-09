import React, { useEffect, useRef, useState } from 'react';
import { MessageSquare, FileText, Package, MapPin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  MessageSquare,
  FileText,
  Package,
  MapPin,
};

const HowItWorksSection: React.FC = () => {
  const { howItWorks } = siteContent;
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

  return (
    <section id="how-it-works" ref={sectionRef} className="py-20 md:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wide text-secondary font-semibold mb-3">
            {howItWorks.eyebrow}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            {howItWorks.heading}
          </h2>
          <p className="text-lg md:text-xl text-text-muted max-w-3xl mx-auto">
            {howItWorks.subtext}
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line - desktop only */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-border" style={{ top: '3rem' }}></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {howItWorks.steps.map((step, index) => {
              const Icon = iconMap[step.icon as keyof typeof iconMap];

              return (
                <div
                  key={step.number}
                  className="relative"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                    transition: `opacity 0.6s ease ${index * 150}ms, transform 0.6s ease ${index * 150}ms`,
                  }}
                >
                  {/* Number badge */}
                  <div className="flex items-center justify-center mb-6">
                    <div className="relative z-10 bg-primary text-white w-12 h-12 flex items-center justify-center rounded-full text-xl font-bold shadow-lg">
                      {step.number}
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="flex justify-center mb-4">
                    <Icon className="text-secondary" size={32} strokeWidth={1.5} />
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-primary mb-3">
                      {step.heading}
                    </h3>
                    <p className="text-text-muted leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
