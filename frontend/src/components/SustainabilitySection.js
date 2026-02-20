import React from 'react';
import { FadeInUp, SlideInLeft, SectionLabel, ParallaxImage, AnimatedCounter } from './AnimationWrappers';
import { Sun, TreePine, Recycle } from 'lucide-react';

const SustainabilitySection = () => {
  return (
    <section id="sustainability" data-testid="sustainability-section" className="section-light relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <SlideInLeft>
          <SectionLabel number="09" title="Sustainability" light />
        </SlideInLeft>

        <FadeInUp>
          <h2 className="font-heading text-4xl md:text-6xl font-semibold text-[#18181b] leading-tight mb-4">
            Green Manufacturing.
            <br />
            <span className="text-[#C41E3A] italic">By Design.</span>
          </h2>
          <p className="text-[#18181b]/50 text-base max-w-xl mb-16">
            Sustainability isn't a badge we wear — it's infrastructure we've built. From rooftop solar to zero-landfill targets, every decision factors in environmental impact.
          </p>
        </FadeInUp>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeInUp delay={0.1}>
            <ParallaxImage
              src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80"
              alt="Solar panels"
              className="aspect-[4/3] rounded-sm"
            />
          </FadeInUp>

          <div>
            <FadeInUp delay={0.2}>
              <h3 className="font-heading text-2xl font-semibold text-[#18181b] mb-6">Rooftop Solar Array</h3>
              <p className="text-[#18181b]/50 text-sm leading-relaxed mb-8">
                Our 200kW rooftop solar installation generates over 60% of our production facility's energy needs. Grid-tied and self-sufficient — reducing our carbon footprint year after year.
              </p>
            </FadeInUp>

            <FadeInUp delay={0.3}>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: Sun, label: 'Solar Powered', value: '60%' },
                  { icon: TreePine, label: 'Carbon Reduction', value: '40%' },
                  { icon: Recycle, label: 'Material Utilization', value: '95%' },
                ].map((item, i) => (
                  <div key={i} className="bg-white p-4 border border-[#18181b]/5 text-center" data-testid={`sustainability-stat-${i}`}>
                    <item.icon size={20} strokeWidth={1.5} className="text-[#C41E3A] mx-auto mb-2" />
                    <span className="font-heading text-2xl font-semibold text-[#18181b] block">{item.value}</span>
                    <span className="font-mono text-[9px] tracking-[0.15em] uppercase text-[#18181b]/40">{item.label}</span>
                  </div>
                ))}
              </div>
            </FadeInUp>
          </div>
        </div>
      </div>
      <div className="section-number">09</div>
    </section>
  );
};

export default SustainabilitySection;
