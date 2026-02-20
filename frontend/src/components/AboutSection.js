import React from 'react';
import { FadeInUp, SlideInLeft, SectionLabel, AccentLine, ParallaxImage } from './AnimationWrappers';

const AboutSection = () => {
  return (
    <section id="about" data-testid="about-section" className="relative overflow-hidden" style={{ background: '#FAF8F5', padding: '50px 0' }}>
      <div className="container-main">
        <SlideInLeft>
          <SectionLabel number="01" title="About" />
        </SlideInLeft>
        <FadeInUp>
          <AccentLine />
        </FadeInUp>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] items-start" style={{ gap: '50px' }}>
          {/* Text */}
          <div>
            <FadeInUp>
              <h2 className="font-display mb-8" style={{
                fontSize: '2.4rem', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#1C1C1E'
              }}>
                Not a factory.
                <br />
                A manufacturing <span style={{ color: '#C8102E' }}>laboratory.</span>
              </h2>
            </FadeInUp>
            <FadeInUp delay={0.1}>
              <p className="font-body mb-5" style={{ fontSize: '0.95rem', color: '#3A3A3C', lineHeight: 1.75 }}>
                Founded in 1994, Qualiance International operates at the intersection of textile science and industrial engineering. We don't see garments as products — we see them as engineering challenges that demand precision, repeatability, and zero-defect execution.
              </p>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <p className="font-body mb-10" style={{ fontSize: '0.95rem', color: '#3A3A3C', lineHeight: 1.75 }}>
                With our corporate headquarters in Mumbai and our purpose-built manufacturing facility in Tirupur, Tamil Nadu, we have spent three decades perfecting the art of technical garment construction — from Swiss military combat systems to performance outerwear for global brands.
              </p>
            </FadeInUp>

            {/* Stat row - 2x2 grid */}
            <FadeInUp delay={0.3}>
              <div className="grid grid-cols-2 gap-5">
                {[
                  { num: '1994', label: 'Established' },
                  { num: '20+', label: 'Years Supplying Swiss Govt' },
                ].map((s, i) => (
                  <div key={i} style={{ borderTop: '3px solid #C8102E', paddingTop: '12px' }}>
                    <span className="font-display block" style={{ fontSize: '1.8rem', fontWeight: 700, color: '#1C1C1E' }}>{s.num}</span>
                    <span className="font-mono" style={{ fontSize: '0.67rem', color: '#6B6B6F', textTransform: 'uppercase', letterSpacing: '0.12em' }}>{s.label}</span>
                  </div>
                ))}
              </div>
            </FadeInUp>
          </div>

          {/* Image */}
          <FadeInUp delay={0.15}>
            <ParallaxImage
              src="https://images.unsplash.com/photo-1565514020176-db79237c636f?auto=format&fit=crop&w=1200&q=80"
              alt="Manufacturing facility"
              className="aspect-[4/5]"
            />
          </FadeInUp>
        </div>
      </div>
      <div className="section-number">01</div>
    </section>
  );
};

export default AboutSection;
