import React from 'react';
import { FadeInUp, SlideInLeft, SectionLabel, StaggerContainer, StaggerItem, AnimatedCounter } from './AnimationWrappers';

const METRICS = [
  { value: '800', label: 'Machines (New Plant)' },
  { value: '1200', label: 'Workers (Full Capacity)' },
  { value: '140000', label: 'Sq. Ft. Built-Up Area' },
  { value: '4.5', label: 'km From Current Facility' },
];

const NextChapterSection = () => {
  return (
    <section id="next-chapter" data-testid="next-chapter-section" className="section-dark noise-overlay grid-lines relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
        <SlideInLeft>
          <SectionLabel number="10" title="The Next Chapter" />
        </SlideInLeft>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <FadeInUp>
              <h2 className="font-heading text-4xl md:text-6xl font-semibold leading-tight mb-6">
                Building the
                <br />
                <span className="text-[#C41E3A] italic">future.</span>
              </h2>
            </FadeInUp>
            <FadeInUp delay={0.1}>
              <p className="text-white/50 text-base leading-relaxed mb-6">
                Just 4.5 km from our current facility, we're investing in a new, purpose-built manufacturing campus that will triple our workforce capacity, expand our machine floor, and position Qualiance to handle the largest international programs.
              </p>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <div className="flex items-center gap-4 mb-8">
                <div className="inline-flex items-center gap-2 border border-white/10 px-4 py-2">
                  <div className="w-2 h-2 bg-[#C41E3A] rounded-full" />
                  <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-white/60">Land Acquired — Construction Pending</span>
                </div>
              </div>
            </FadeInUp>
            <FadeInUp delay={0.25}>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-white/30">Target Year</span>
                <span className="font-heading text-3xl font-semibold text-[#C41E3A]">2026</span>
              </div>
            </FadeInUp>
          </div>

          <StaggerContainer className="grid grid-cols-2 gap-4">
            {METRICS.map((m, i) => (
              <StaggerItem key={i}>
                <div
                  data-testid={`next-chapter-metric-${i}`}
                  className="bg-white/5 backdrop-blur-sm border border-white/5 p-6 hover:border-[#C41E3A]/30 transition-all duration-300"
                >
                  <span className="font-heading text-3xl md:text-4xl font-semibold text-white block mb-2">
                    <AnimatedCounter target={m.value} />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-white/40">{m.label}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
      <div className="section-number">10</div>
    </section>
  );
};

export default NextChapterSection;
