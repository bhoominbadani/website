import React from 'react';
import { FadeInUp, SlideInLeft, SectionLabel, StaggerContainer, StaggerItem } from './AnimationWrappers';

const BRANDS = [
  { name: 'Coolibar', desc: 'Sun-protective apparel leader', specialty: 'UPF 50+ garments, UV-blocking fabrics' },
  { name: 'Skechers', desc: 'Performance lifestyle brand', specialty: 'Technical activewear, performance knits' },
  { name: 'Little Green Radicals', desc: 'Organic childrenswear', specialty: 'GOTS-certified, sustainable collections' },
  { name: 'Armtec', desc: 'Defense equipment supplier', specialty: 'Tactical gear, ballistic-rated garments' },
  { name: 'Militär Shop', desc: 'Military retail specialist', specialty: 'Combat uniforms, field equipment' },
];

const BrandPortfolioSection = () => {
  return (
    <section id="brands" data-testid="brands-section" className="section-light relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <SlideInLeft>
          <SectionLabel number="07" title="Brand Portfolio" light />
        </SlideInLeft>

        <FadeInUp>
          <h2 className="font-heading text-4xl md:text-6xl font-semibold text-[#18181b] leading-tight mb-4">
            Brand <span className="text-[#C41E3A] italic">portfolio.</span>
          </h2>
          <p className="text-[#18181b]/50 text-base max-w-xl mb-16">
            Trusted by performance brands where specification compliance is non-negotiable.
          </p>
        </FadeInUp>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BRANDS.map((brand, i) => (
            <StaggerItem key={i}>
              <div
                data-testid={`brand-${i}`}
                className="bg-white p-8 border border-[#18181b]/5 hover:border-[#C41E3A]/20 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-12 h-12 bg-[#18181b] flex items-center justify-center mb-6">
                  <span className="font-heading text-lg font-bold text-white">{brand.name[0]}</span>
                </div>
                <h3 className="font-heading text-xl font-semibold text-[#18181b] mb-1">{brand.name}</h3>
                <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#C41E3A] block mb-3">{brand.desc}</span>
                <p className="text-[#18181b]/40 text-xs">{brand.specialty}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
      <div className="section-number">07</div>
    </section>
  );
};

export default BrandPortfolioSection;
