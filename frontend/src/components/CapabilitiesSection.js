import React from 'react';
import { FadeInUp, SectionLabelLight, AccentLineLight, StaggerContainer, StaggerItem } from './AnimationWrappers';
import { Shield, Layers, Zap, Scissors, Wind, Thermometer } from 'lucide-react';

const CAPABILITIES = [
  { icon: Shield, num: '01', title: 'Seam Sealing', desc: 'Hot-air welded PU seam tape at 420\u00b0C for zero-leak construction across all waterproof garments.' },
  { icon: Layers, num: '02', title: 'Bonded & Sew-Free Assembly', desc: 'Thermally bonded panels eliminate needle penetration. No holes. No weak points. Pure structural integrity.' },
  { icon: Scissors, num: '03', title: 'Laser Cutting & Perforation', desc: 'CO\u2082 laser systems for \u00b10.1mm precision cutting and micro-perforation ventilation patterns.' },
  { icon: Zap, num: '04', title: 'Ultrasonic Welding', desc: 'High-frequency vibration bonding for synthetic fabrics. Clean edges, zero fraying, maximum durability.' },
  { icon: Wind, num: '05', title: 'Down Filling & Quilting', desc: 'Automated filling systems with gram-accurate distribution. Baffle-box and stitch-through quilting options.' },
  { icon: Thermometer, num: '06', title: 'Reflective & Fusing', desc: 'Heat press fusing with \u00b12\u00b0C control for interlinings, reflective transfers, and laminated patches.' },
];

const CapabilitiesSection = () => {
  return (
    <section id="capabilities" data-testid="capabilities-section" className="relative overflow-hidden" style={{ background: '#1C1C1E', padding: '50px 0' }}>
      <div className="container-main relative z-10">
        <SectionLabelLight number="03" title="Capabilities" />
        <FadeInUp>
          <AccentLineLight />
          <h2 className="font-display text-white mb-3" style={{ fontSize: '2.4rem', fontWeight: 700 }}>
            Beyond cut <span style={{ color: '#C8102E' }}>and sew.</span>
          </h2>
          <p className="font-body mb-12" style={{ fontSize: '1rem', fontWeight: 300, color: 'rgba(255,255,255,0.6)', maxWidth: '580px' }}>
            Six in-house controlled processes that give us full command over every stitch, bond, and seal.
          </p>
        </FadeInUp>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{ gap: '2px' }}>
          {CAPABILITIES.map((cap, i) => (
            <StaggerItem key={i}>
              <div
                data-testid={`capability-${i}`}
                className="card-dark relative group"
                style={{ padding: '1.4rem 1.5rem' }}
              >
                {/* Top red bar */}
                <div className="absolute top-0 left-0 w-[40px] h-[3px]" style={{ background: '#C8102E' }} />
                <span className="font-mono block mb-4" style={{ fontSize: '0.67rem', color: 'rgba(255,255,255,0.35)' }}>{cap.num}</span>
                <h3 className="font-display text-white mb-3" style={{ fontSize: '1.1rem', fontWeight: 600 }}>{cap.title}</h3>
                <p className="font-body" style={{ fontSize: '0.85rem', fontWeight: 300, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{cap.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
      <div className="section-number" style={{ color: 'rgba(255,255,255,0.03)' }}>03</div>
    </section>
  );
};

export default CapabilitiesSection;
