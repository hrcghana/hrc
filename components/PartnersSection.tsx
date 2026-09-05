'use client';

import { useEffect, useState } from 'react';
import Reveal from './Reveal';
import { Handshake } from 'lucide-react';

const partners = [
  {
    name: 'Optisware',
    description: 'Technology solutions and digital transformation',
  },
  {
    name: 'Ghana TVET Commission',
    description: 'Technical and Vocational Education and Training',
  },
  {
    name: 'Ministry of Education',
    description: 'National education policy and development',
  },
  {
    name: 'GIZ',
    description: 'German development cooperation',
  },
  {
    name: 'World Bank',
    description: 'International development and financing',
  },
  {
    name: 'IFC',
    description: 'International Finance Corporation',
  },
];

const PartnersSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('partners');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="partners" className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-10 sm:mb-16 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="block w-8 h-px bg-hrc-red"></span>
            <span className="text-xs font-semibold tracking-widest uppercase text-hrc-red">Our Partners</span>
            <span className="block w-8 h-px bg-hrc-red"></span>
          </div>
          <h2 className="speakable text-3xl sm:text-4xl md:text-5xl font-bold text-hrc-blue mb-3 sm:mb-4">
            Trusted Partnership Companies
          </h2>
          <p className="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto">
            We collaborate with leading organizations to deliver exceptional value and drive meaningful impact
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {partners.map((partner, index) => (
            <Reveal key={partner.name} delayMs={index * 100} className="h-full">
              <div className="relative group h-full bg-gray-50 rounded-xl p-5 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-t-4 border-hrc-blue">
                {/* Icon */}
                <div className="relative mb-4 sm:mb-6">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 hexagon bg-hrc-blue text-white flex items-center justify-center mx-auto transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <Handshake size={24} className="sm:hidden" />
                    <Handshake size={32} className="hidden sm:block" />
                  </div>
                </div>

                {/* Partner Name */}
                <h3 className="text-lg sm:text-xl font-bold text-hrc-blue mb-2 sm:mb-3 text-center group-hover:text-hrc-red transition-colors duration-300">
                  {partner.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-500 text-center">
                  {partner.description}
                </p>

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-hrc-red/5 to-hrc-blue/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
