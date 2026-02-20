import React from 'react';
import { FadeInUp, SlideInLeft, SectionLabel, StaggerContainer, StaggerItem } from './AnimationWrappers';
import { CheckCircle } from 'lucide-react';

const CERTS = [
  { code: 'ISO 9001:2015', title: 'Quality Management', desc: 'International standard for quality management systems' },
  { code: 'ISO 14001:2015', title: 'Environmental Management', desc: 'Framework for environmental management systems' },
  { code: 'ISO 45001:2018', title: 'Occupational Health & Safety', desc: 'Global standard for workplace safety' },
  { code: 'SA 8000', title: 'Social Accountability', desc: 'Social certification standard for decent workplaces' },
  { code: 'SEDEX SMETA', title: 'Ethical Trade Audit', desc: 'Most widely used ethical trade audit methodology' },
  { code: 'GOTS', title: 'Global Organic Textile Standard', desc: 'Leading processing standard for organic textiles' },
  { code: 'GRS', title: 'Global Recycled Standard', desc: 'Verification of recycled content in products' },
];

const ComplianceSection = () => {
  return (
    <section id="compliance" data-testid="compliance-section" className="section-light relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <SlideInLeft>
          <SectionLabel number="03" title="Compliance" light />
        </SlideInLeft>

        <FadeInUp>
          <h2 className="font-heading text-4xl md:text-6xl font-semibold text-[#18181b] leading-tight mb-4">
            Certified. Audited. <span className="text-[#C41E3A] italic">Verified.</span>
          </h2>
          <p className="text-[#18181b]/50 text-base max-w-xl mb-16">
            Every claim backed by international standards. Every process open to scrutiny.
          </p>
        </FadeInUp>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CERTS.map((cert, i) => (
            <StaggerItem key={i}>
              <div
                data-testid={`cert-${i}`}
                className="bg-white p-6 border border-[#18181b]/5 hover:border-[#C41E3A]/30 transition-all duration-300 hover:-translate-y-1 group"
              >
                <CheckCircle size={20} strokeWidth={1.5} className="text-[#C41E3A] mb-4" />
                <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-[#C41E3A] block mb-2">{cert.code}</span>
                <h3 className="font-heading text-lg font-semibold text-[#18181b] mb-2">{cert.title}</h3>
                <p className="text-[#18181b]/40 text-xs leading-relaxed">{cert.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
      <div className="section-number">03</div>
    </section>
  );
};

export default ComplianceSection;
