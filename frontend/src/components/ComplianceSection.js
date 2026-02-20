import React from 'react';
import { FadeInUp, SlideInLeft, SectionLabel, AccentLine, StaggerContainer, StaggerItem } from './AnimationWrappers';
import { CheckCircle } from 'lucide-react';

const CERTS = [
  { code: 'ISO 9001', title: 'Quality Management', desc: 'International standard for quality management systems' },
  { code: 'ISO 14001', title: 'Environmental Management', desc: 'Framework for environmental management systems' },
  { code: 'ISO 45001', title: 'Occupational Health & Safety', desc: 'Global standard for workplace safety' },
  { code: 'SA 8000', title: 'Social Accountability', desc: 'Social certification standard for decent workplaces' },
  { code: 'SMETA', title: 'Ethical Trade Audit', desc: 'Most widely used ethical trade audit methodology' },
  { code: 'GOTS', title: 'Global Organic Textile', desc: 'Leading processing standard for organic textiles' },
  { code: 'GRS', title: 'Global Recycled Standard', desc: 'Verification of recycled content in products' },
];

const ComplianceSection = () => {
  return (
    <section id="compliance" data-testid="compliance-section" className="relative overflow-hidden" style={{ background: '#F5F0EB', padding: '70px 0' }}>
      <div className="container-main">
        <SlideInLeft>
          <SectionLabel number="02" title="Compliance" />
        </SlideInLeft>
        <FadeInUp>
          <AccentLine />
          <h2 className="font-display mb-3" style={{ fontSize: '2.4rem', fontWeight: 700, letterSpacing: '-0.02em', color: '#1C1C1E' }}>
            Certified. Audited. <span style={{ color: '#C8102E' }}>Verified.</span>
          </h2>
          <p className="font-body mb-12" style={{ fontSize: '1.05rem', color: '#6B6B6F' }}>
            Every claim backed by international standards. Every process open to scrutiny.
          </p>
        </FadeInUp>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" style={{ gap: '14px' }}>
          {CERTS.map((cert, i) => (
            <StaggerItem key={i}>
              <div
                data-testid={`cert-${i}`}
                className="card-light"
                style={{ padding: '1.8rem 2rem' }}
              >
                <div className="cert-badge mb-4">
                  <span>{cert.code}</span>
                </div>
                <h3 className="font-display mb-2" style={{ fontSize: '0.95rem', fontWeight: 600, color: '#1C1C1E' }}>{cert.title}</h3>
                <p className="font-body" style={{ fontSize: '0.78rem', color: '#6B6B6F', lineHeight: 1.6 }}>{cert.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
      <div className="section-number">02</div>
    </section>
  );
};

export default ComplianceSection;
