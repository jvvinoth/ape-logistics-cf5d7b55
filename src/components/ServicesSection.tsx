import React, { useEffect, useRef, useState } from 'react';
import { Plane, Warehouse, Truck, LineChart, Settings } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Plane,
  Warehouse,
  Truck,
  LineChart,
  Settings,
};

const ServicesSection: React.FC = () => {
  const { services } = siteContent;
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
    <section id="services" ref={sectionRef} className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wide text-secondary font-semibold mb-3">
            {services.eyebrow}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            {services.heading}
          </h2>
          <p className="text-lg md:text-xl text-text-muted max-w-3xl mx-auto">
            {services.subtext}
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.items.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            const isLastCard = index === services.items.length - 1;

            return (
              <div
                key={service.id}
                className={`bg-background rounded-2xl p-8 border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                  isLastCard ? 'lg:col-span-3 lg:max-w-2xl lg:mx-auto' : ''
                }`}
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  transition: `opacity 0.5s ease ${index * 100}ms, transform 0.5s ease ${index * 100}ms`,
                }}
              >
                <div className="mb-6">
                  <Icon className="text-primary" size={48} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-semibold text-primary mb-4">
                  {service.heading}
                </h3>
                <p className="text-text-muted leading-relaxed">
                  {service.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
