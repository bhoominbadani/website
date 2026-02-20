import React from 'react';
import { FadeInUp, SlideInLeft, SectionLabel, ParallaxImage } from './AnimationWrappers';

const AboutSection = () => {
  return (
    <section id="about" data-testid="about-section" className="section-light relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <SlideInLeft>
          <SectionLabel number="01" title="About" light />
        </SlideInLeft>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <div>
            <FadeInUp>
              <h2 className="font-heading text-4xl md:text-6xl font-semibold text-[#18181b] leading-tight mb-8">
                Not a factory.
                <br />
                A manufacturing <span className="text-[#C41E3A] italic">laboratory.</span>
              </h2>
            </FadeInUp>
            <FadeInUp delay={0.15}>
              <p className="text-[#18181b]/70 text-base leading-relaxed mb-6">
                Founded in 1994, Qualiance International operates at the intersection of textile science and industrial engineering. We don't see garments as products — we see them as engineering challenges that demand precision, repeatability, and zero-defect execution.
              </p>
            </FadeInUp>
            <FadeInUp delay={0.25}>
              <p className="text-[#18181b]/70 text-base leading-relaxed mb-10">
                With our corporate headquarters in Mumbai and our purpose-built manufacturing facility in Tirupur, Tamil Nadu, we have spent three decades perfecting the art of technical garment construction — from Swiss military combat systems to performance outerwear for global brands.
              </p>
            </FadeInUp>

            {/* Key facts */}
            <FadeInUp delay={0.35}>
              <div className="grid grid-cols-2 gap-6">
                <div className="border-l-2 border-[#C41E3A] pl-4">
                  <span className="font-heading text-3xl font-semibold text-[#18181b]">1994</span>
                  <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-[#18181b]/40 mt-1">Established</p>
                </div>
                <div className="border-l-2 border-[#C41E3A] pl-4">
                  <span className="font-heading text-3xl font-semibold text-[#18181b]">20+</span>
                  <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-[#18181b]/40 mt-1">Years Supplying Swiss Govt</p>
                </div>
              </div>
            </FadeInUp>
          </div>

          {/* Image */}
          <FadeInUp delay={0.2}>
            <div className="relative">
              <ParallaxImage
                src="https://images.unsplash.com/photo-1565514020176-db79237c636f?auto=format&fit=crop&w=1200&q=80"
                alt="Manufacturing facility"
                className="aspect-[4/5] rounded-sm"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#C41E3A] text-white p-6">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase block mb-1">Location</span>
                <span className="font-heading text-lg">Tirupur, Tamil Nadu</span>
              </div>
            </div>
          </FadeInUp>
        </div>
      </div>

      <div className="section-number">01</div>
    </section>
  );
};

export default AboutSection;
