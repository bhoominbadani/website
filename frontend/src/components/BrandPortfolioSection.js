import React from 'react';
import { FadeInUp, SectionLabel, AccentLine, StaggerContainer, StaggerItem } from './AnimationWrappers';

const BRANDS = [
  { name: 'Coolibar', desc: 'Sun-protective apparel leader', specialty: 'UPF 50+ garments, UV-blocking fabrics' },
  { name: 'Skechers', desc: 'Performance lifestyle brand', specialty: 'Technical activewear, performance knits' },
  { name: 'Little Green Radicals', desc: 'Organic childrenswear', specialty: 'GOTS-certified, sustainable collections' },
  { name: 'Armtec', desc: 'Defense equipment supplier', specialty: 'Tactical gear, ballistic-rated garments' },
  { name: 'Milit\u00e4r Shop', desc: 'Military retail specialist', specialty: 'Combat uniforms, field equipment' },
];

const BrandPortfolioSection = () => {
  return (
    <section id="brands" data-testid="brands-section" className="relative overflow-hidden" style={{ background: '#FAF8F5', padding: '70px 0' }}>
      <div className="container-main text-center">
        <SectionLabel number="07" title="Brand Portfolio" />
        <FadeInUp>
          <AccentLine />
          <h2 className="font-display mb-3" style={{ fontSize: '2.8rem', fontWeight: 700, color: '#1C1C1E' }}>
            Brand <span style={{ color: '#C8102E' }}>portfolio.</span>
          </h2>
          <p className="font-body mb-14 mx-auto" style={{ fontSize: '1.05rem', color: '#6B6B6F', maxWidth: '500px' }}>
            Trusted by performance brands where specification compliance is non-negotiable.
          </p>
        </FadeInUp>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mx-auto" style={{ gap: '14px', maxWidth: '960px' }}>
          {BRANDS.map((brand, i) => (
            <StaggerItem key={i}>
              <div data-testid={`brand-${i}`} className="card-light text-left" style={{ padding: '2.5rem 2rem', minHeight: '200px' }}>
                {/* Logo placeholder */}
                <div className="w-full h-10 flex items-center mb-6" style={{ opacity: 0.75 }}>
                  <span className="font-display" style={{ fontSize: '1.3rem', fontWeight: 700, color: '#1C1C1E' }}>{brand.name}</span>
                </div>
                <span className="font-mono block mb-2" style={{ fontSize: '0.6rem', fontWeight: 500, color: '#6B6B6F', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{brand.desc}</span>
                <p className="font-body" style={{ fontSize: '0.72rem', color: '#6B6B6F' }}>{brand.specialty}</p>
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
