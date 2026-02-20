import React from 'react';
import { FadeInUp, SlideInLeft, SectionLabel, StaggerContainer, StaggerItem } from './AnimationWrappers';

const GOV_CLIENTS = [
  { name: 'Armasuisse', desc: 'Federal Office for Defence Procurement', items: 'Combat uniforms, tactical outerwear, field equipment' },
  { name: 'SBB — Swiss Federal Railways', desc: 'National Railway Operator', items: 'Crew uniforms, hi-vis workwear, weather-resistant outerwear' },
  { name: 'Kanton Zürich Sicherheitsdirektion', desc: 'Zurich Security Directorate', items: 'Police uniforms, tactical gear, ceremonial dress' },
  { name: 'EZV — Swiss Customs', desc: 'Federal Customs Administration', items: 'Border patrol uniforms, all-weather outerwear' },
  { name: 'AMZ — Civil Protection', desc: 'Civil Defence Organization', items: 'Emergency response gear, protective workwear' },
];

const GovernmentSection = () => {
  return (
    <section id="government" data-testid="government-section" className="section-dark noise-overlay swiss-cross-bg relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
        <SlideInLeft>
          <SectionLabel number="06" title="Government Portfolio" />
        </SlideInLeft>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <FadeInUp>
              <h2 className="font-heading text-4xl md:text-6xl font-semibold leading-tight mb-6">
                Trusted by the Swiss
                <br />
                <span className="text-[#C41E3A] italic">Confederation</span>
                <br />
                since 1994.
              </h2>
            </FadeInUp>
            <FadeInUp delay={0.15}>
              <p className="text-white/50 text-base leading-relaxed mb-8">
                For over two decades, we have been the trusted manufacturing partner for Switzerland's most demanding institutions. Every order, every audit, every specification — met without exception.
              </p>
            </FadeInUp>
            <FadeInUp delay={0.25}>
              <div className="flex gap-8 border-t border-white/10 pt-6">
                <div>
                  <span className="font-heading text-3xl font-semibold text-white">20+</span>
                  <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-white/40 block mt-1">Years of Orders</span>
                </div>
                <div>
                  <span className="font-heading text-3xl font-semibold text-white">100%</span>
                  <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-white/40 block mt-1">Spec Compliance</span>
                </div>
              </div>
            </FadeInUp>
          </div>

          {/* Client list */}
          <StaggerContainer className="space-y-px">
            {GOV_CLIENTS.map((client, i) => (
              <StaggerItem key={i}>
                <div
                  data-testid={`gov-client-${i}`}
                  className="bg-white/5 backdrop-blur-sm p-6 border border-white/5 hover:border-[#C41E3A]/30 transition-all duration-300 group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-white mb-1 group-hover:text-[#C41E3A] transition-colors">
                        {client.name}
                      </h3>
                      <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-white/30 block mb-3">{client.desc}</span>
                      <p className="text-white/40 text-xs">{client.items}</p>
                    </div>
                    {/* Swiss cross mini */}
                    <div className="w-8 h-8 bg-[#C41E3A]/10 flex items-center justify-center shrink-0">
                      <span className="text-[#C41E3A] text-lg font-light">+</span>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
      <div className="section-number">06</div>
    </section>
  );
};

export default GovernmentSection;
