import React from 'react';
import { FadeInUp, SlideInLeft, SectionLabel, ParallaxImage } from './AnimationWrappers';
import { Sun, Leaf, Factory } from 'lucide-react';

const ManufacturingSection = () => {
  return (
    <section id="manufacturing" data-testid="manufacturing-section" className="section-dark noise-overlay relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
        <SlideInLeft>
          <SectionLabel number="08" title="Manufacturing & Quality" />
        </SlideInLeft>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <FadeInUp>
              <h2 className="font-heading text-4xl md:text-6xl font-semibold leading-tight mb-6">
                Built to <span className="text-[#C41E3A] italic">Manufacture.</span>
              </h2>
            </FadeInUp>
            <FadeInUp delay={0.1}>
              <p className="text-white/50 text-base leading-relaxed mb-8">
                Our purpose-built facility in Tirupur, Tamil Nadu, is designed from the ground up for precision garment manufacturing. Automated cutting, solar-powered operations, and climate-controlled production floors ensure every piece meets specification.
              </p>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <div className="space-y-4">
                {[
                  { icon: Factory, label: 'Automated Cutting Floor', desc: 'CNC-controlled multi-ply cutting with ±0.1mm tolerance' },
                  { icon: Sun, label: 'Solar-Powered Production', desc: '60% energy from rooftop solar array, grid-tied system' },
                  { icon: Leaf, label: 'Zero-Landfill Target', desc: 'Waste reduction program with 95% material utilization' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 bg-white/5 p-4 border border-white/5">
                    <item.icon size={20} strokeWidth={1.5} className="text-[#C41E3A] mt-0.5 shrink-0" />
                    <div>
                      <h4 className="text-white text-sm font-medium mb-1">{item.label}</h4>
                      <p className="text-white/40 text-xs">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeInUp>
          </div>

          <FadeInUp delay={0.15}>
            <ParallaxImage
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80"
              alt="Manufacturing facility"
              className="aspect-[3/4] rounded-sm"
            />
          </FadeInUp>
        </div>
      </div>
      <div className="section-number">08</div>
    </section>
  );
};

export default ManufacturingSection;
