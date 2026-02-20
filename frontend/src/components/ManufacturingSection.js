import React from 'react';
import { FadeInUp, SectionLabel, AccentLine, ParallaxImage } from './AnimationWrappers';
import { Sun, Factory, Leaf } from 'lucide-react';

const ManufacturingSection = () => {
  return (
    <section id="manufacturing" data-testid="manufacturing-section" className="relative overflow-hidden" style={{ background: '#F5F0EB', padding: '70px 0' }}>
      <div className="container-main">
        <SectionLabel number="08" title="Infrastructure" />
        <FadeInUp>
          <AccentLine />
          <h2 className="font-display mb-3" style={{ fontSize: '2.8rem', fontWeight: 700, color: '#1C1C1E' }}>
            Built to <span style={{ color: '#C8102E' }}>Manufacture.</span>
          </h2>
          <p className="font-body mb-10" style={{ fontSize: '1.1rem', color: '#6B6B6F', maxWidth: '640px' }}>
            Our purpose-built facility in Tirupur, Tamil Nadu, is designed from the ground up for precision garment manufacturing.
          </p>
        </FadeInUp>

        {/* Hero building image */}
        <FadeInUp delay={0.1}>
          <div className="relative rounded-xl overflow-hidden mb-10" style={{ height: '420px' }}>
            <img
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=80"
              alt="Manufacturing facility"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(28,28,30,0.7) 0%, transparent 60%)' }} />
            {/* Stat badges on image */}
            <div className="absolute bottom-6 left-6 flex gap-3">
              {[
                { icon: Factory, label: 'Automated Cutting' },
                { icon: Sun, label: 'Solar Powered' },
                { icon: Leaf, label: 'Zero-Landfill Target' },
              ].map((badge, i) => (
                <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)' }}>
                  <badge.icon size={14} color="#C8102E" />
                  <span className="font-mono" style={{ fontSize: '0.6rem', color: '#1C1C1E', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{badge.label}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeInUp>

        {/* Info cards */}
        <FadeInUp delay={0.2}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: 'Automated Cutting Floor', desc: 'CNC-controlled multi-ply cutting with \u00b10.1mm tolerance', tags: ['CNC Control', 'Multi-Ply'] },
              { title: 'Solar-Powered Production', desc: '60% energy from rooftop solar array, grid-tied system', tags: ['200kW Solar', 'Grid-Tied'] },
              { title: 'Zero-Waste Program', desc: '95% material utilization with waste reduction protocols', tags: ['95% Utilization', 'Recycling'] },
            ].map((item, i) => (
              <div key={i} className="card-light" style={{ padding: '1.5rem' }}>
                <h4 className="font-display mb-2" style={{ fontSize: '1rem', fontWeight: 600, color: '#1C1C1E' }}>{item.title}</h4>
                <p className="font-body mb-3" style={{ fontSize: '0.82rem', color: '#6B6B6F', lineHeight: 1.6 }}>{item.desc}</p>
                <div className="flex gap-1.5">
                  {item.tags.map((tag, ti) => (
                    <span key={ti} className="font-mono" style={{
                      fontSize: '0.52rem', background: '#1C1C1E', color: '#FFFFFF',
                      padding: '3px 8px', borderRadius: '3px', letterSpacing: '0.08em', textTransform: 'uppercase',
                    }}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </FadeInUp>
      </div>
      <div className="section-number">08</div>
    </section>
  );
};

export default ManufacturingSection;
