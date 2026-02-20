import React from 'react';
import { FadeInUp, SectionLabel, AccentLine, ParallaxImage } from './AnimationWrappers';
import { Leaf, Sun, Recycle } from 'lucide-react';

const SustainabilitySection = () => {
  return (
    <section id="sustainability" data-testid="sustainability-section" className="relative overflow-hidden" style={{ background: '#F0F7F2', padding: '80px 0' }}>
      <div className="container-main">
        <SectionLabel number="09" title="Sustainability" />
        <FadeInUp>
          <div className="accent-line" style={{ background: '#2D8B4E' }} />
          <h2 className="font-display mb-3" style={{ fontSize: '2.6rem', fontWeight: 700, color: '#1C1C1E' }}>
            Green Manufacturing. <span style={{ color: '#2D8B4E' }}>By Design.</span>
          </h2>
          <p className="font-body mb-14" style={{ fontSize: '1rem', color: '#3A3A3C', maxWidth: '600px' }}>
            Sustainability isn't a badge we wear — it's infrastructure we've built. Every decision factors in environmental impact.
          </p>
        </FadeInUp>

        {/* Primary card - full width with image */}
        <FadeInUp delay={0.1}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="rounded-xl overflow-hidden" style={{ border: '1px solid rgba(45,139,78,0.15)' }}>
              <ParallaxImage
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80"
                alt="Solar panels"
                className="aspect-[4/3]"
              />
            </div>
            <div className="flex flex-col justify-center" style={{ background: '#FFFFFF', borderRadius: '12px', padding: '2rem', border: '1px solid rgba(45,139,78,0.15)' }}>
              <h3 className="font-display mb-4" style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1C1C1E' }}>Rooftop Solar Array</h3>
              <p className="font-body mb-6" style={{ fontSize: '0.82rem', color: '#3A3A3C', lineHeight: 1.6 }}>
                Our 200kW rooftop solar installation generates over 60% of our production facility's energy needs. Grid-tied and self-sufficient.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Solar Powered', 'Grid-Tied', 'Carbon Reduction'].map((tag, i) => (
                  <span key={i} className="sustainability-tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </FadeInUp>

        {/* Secondary cards */}
        <FadeInUp delay={0.2}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon: Sun, value: '60%', label: 'Solar Energy', desc: 'Production powered by rooftop solar array' },
              { icon: Recycle, value: '95%', label: 'Material Utilization', desc: 'Industry-leading waste reduction program' },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start" style={{ background: '#FFFFFF', borderRadius: '12px', padding: '1.5rem', border: '1px solid rgba(45,139,78,0.15)' }} data-testid={`sustainability-stat-${i}`}>
                <item.icon size={20} color="#2D8B4E" className="mt-1 shrink-0" />
                <div>
                  <span className="font-display block" style={{ fontSize: '1.8rem', fontWeight: 700, color: '#1C1C1E' }}>{item.value}</span>
                  <span className="font-mono block mb-1" style={{ fontSize: '0.6rem', color: '#2D8B4E', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{item.label}</span>
                  <p className="font-body" style={{ fontSize: '0.78rem', color: '#6B6B6F' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </FadeInUp>
      </div>
      <div className="section-number" style={{ color: 'rgba(45,139,78,0.06)' }}>09</div>
    </section>
  );
};

export default SustainabilitySection;
