import React from 'react';
import { FadeInUp, SlideInLeft, SectionLabel, StaggerContainer, StaggerItem } from './AnimationWrappers';
import { Shield, Layers, Zap, Scissors, Wind, Thermometer } from 'lucide-react';

const CAPABILITIES = [
  { icon: Shield, title: 'Seam Sealing', desc: 'Hot-air welded PU seam tape at 420°C for zero-leak construction across all waterproof garments.' },
  { icon: Layers, title: 'Bonded & Sew-Free Assembly', desc: 'Thermally bonded panels eliminate needle penetration. No holes. No weak points. Pure structural integrity.' },
  { icon: Scissors, title: 'Laser Cutting & Perforation', desc: 'CO₂ laser systems for ±0.1mm precision cutting and micro-perforation ventilation patterns.' },
  { icon: Zap, title: 'Ultrasonic Welding', desc: 'High-frequency vibration bonding for synthetic fabrics. Clean edges, zero fraying, maximum durability.' },
  { icon: Wind, title: 'Down Filling & Quilting', desc: 'Automated filling systems with gram-accurate distribution. Baffle-box and stitch-through quilting options.' },
  { icon: Thermometer, title: 'Reflective & Fusing Technology', desc: 'Heat press fusing with ±2°C control for interlinings, reflective transfers, and laminated patches.' },
];

const CapabilitiesSection = () => {
  return (
    <section id="capabilities" data-testid="capabilities-section" className="section-dark noise-overlay relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
        <SlideInLeft>
          <SectionLabel number="02" title="Capabilities" />
        </SlideInLeft>

        <FadeInUp>
          <h2 className="font-heading text-4xl md:text-6xl font-semibold leading-tight mb-4">
            Beyond cut <span className="text-[#C41E3A] italic">and sew.</span>
          </h2>
          <p className="text-white/50 text-base max-w-xl mb-16">
            Six in-house controlled processes that give us full command over every stitch, bond, and seal.
          </p>
        </FadeInUp>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {CAPABILITIES.map((cap, i) => (
            <StaggerItem key={i}>
              <div
                data-testid={`capability-${i}`}
                className="bg-[#09090b] p-8 md:p-10 group hover:bg-[#18181b] transition-colors duration-500 relative"
              >
                <cap.icon size={28} strokeWidth={1.5} className="text-[#C41E3A] mb-6" />
                <h3 className="font-heading text-xl font-semibold mb-3 text-white">{cap.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{cap.desc}</p>
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#C41E3A] group-hover:w-full transition-all duration-500" />
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
      <div className="section-number">02</div>
    </section>
  );
};

export default CapabilitiesSection;
