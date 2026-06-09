import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, Mail, Phone } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const ContactSection: React.FC = () => {
  const { contact } = siteContent;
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
    <section id="contact" ref={sectionRef} className="py-20 md:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-wide text-secondary font-semibold mb-3">
            {contact.eyebrow}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            {contact.heading}
          </h2>
          <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto">
            {contact.subtext}
          </p>
        </div>

        {/* Contact card */}
        <div
          className="bg-gradient-to-br from-primary to-secondary rounded-3xl p-8 md:p-12 text-white shadow-2xl text-center"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'scale(1)' : 'scale(0.95)',
            transition: 'opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s',
          }}
        >
          <div className="mb-8">
            <MessageCircle className="mx-auto text-white" size={64} strokeWidth={1.5} />
          </div>

          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            Let's get your goods moving
          </h3>

          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            {contact.altText}
          </p>

          <a
            href={contact.ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-accent text-white px-10 py-5 rounded-full text-lg font-semibold hover:bg-accent-dark transition-all duration-200 shadow-xl hover:shadow-2xl hover:scale-[1.05] mb-8"
          >
            <MessageCircle className="mr-3" size={24} />
            {contact.cta}
          </a>

          {/* Alternative contact methods */}
          <div className="pt-8 border-t border-white/20">
            <p className="text-sm text-white/70 mb-4">Or reach out via:</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white/90">
              <div className="flex items-center">
                <Mail size={18} className="mr-2" />
                <span className="text-sm">inquiry@apelogistics.com</span>
              </div>
              <div className="flex items-center">
                <Phone size={18} className="mr-2" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
