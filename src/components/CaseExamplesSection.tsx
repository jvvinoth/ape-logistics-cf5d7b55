import React, { useEffect, useRef, useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const CaseExamplesSection: React.FC = () => {
  const { caseExamples } = siteContent;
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
    <section id="case-examples" ref={sectionRef} className="py-20 md:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wide text-secondary font-semibold mb-3">
            {caseExamples.eyebrow}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            {caseExamples.heading}
          </h2>
          <p className="text-lg md:text-xl text-text-muted max-w-3xl mx-auto">
            {caseExamples.subtext}
          </p>
        </div>

        {/* Case cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseExamples.cases.map((caseItem, index) => (
            <div
              key={caseItem.company}
              className="bg-white rounded-2xl p-8 border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: `opacity 0.6s ease ${index * 150}ms, transform 0.6s ease ${index * 150}ms`,
              }}
            >
              {/* Stat badge */}
              <div className="mb-6">
                <div className="inline-flex items-center justify-center bg-accent/10 rounded-full px-4 py-2">
                  <TrendingUp className="text-accent mr-2" size={20} strokeWidth={2} />
                  <span className="text-2xl font-bold text-accent">{caseItem.stat}</span>
                </div>
                <p className="text-sm text-text-muted mt-2 font-medium">{caseItem.statLabel}</p>
              </div>

              {/* Company */}
              <h3 className="text-xl font-bold text-primary mb-4">
                {caseItem.company}
              </h3>

              {/* Details */}
              <div className="space-y-4 flex-grow">
                <div>
                  <p className="text-sm font-semibold text-secondary uppercase tracking-wide mb-1">
                    Challenge
                  </p>
                  <p className="text-text-muted">
                    {caseItem.challenge}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-secondary uppercase tracking-wide mb-1">
                    Solution
                  </p>
                  <p className="text-text-muted">
                    {caseItem.solution}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-secondary uppercase tracking-wide mb-1">
                    Result
                  </p>
                  <p className="text-text-muted">
                    {caseItem.result}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseExamplesSection;
