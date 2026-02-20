import React from 'react';
import { motion } from 'framer-motion';
import { FadeInUp, AnimatedCounter } from './AnimationWrappers';
import { ChevronDown } from 'lucide-react';

const METRICS = [
  { value: '30', suffix: '+', label: 'Years of Precision' },
  { value: '45000', suffix: '', label: 'Sq. Ft. Facility' },
  { value: '400', suffix: '+', label: 'Skilled Workforce' },
];

const HeroSection = () => {
  return (
    <section id="hero" data-testid="hero-section" className="relative min-h-screen flex items-end pb-20 md:pb-32 section-dark noise-overlay grid-lines overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090b] via-transparent to-[#09090b] z-10" />
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&w=2000&q=80"
          alt="Technical fabric close-up"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      {/* Red glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-[120px] z-10" style={{ background: 'radial-gradient(circle, rgba(196,30,58,0.3), transparent)' }} />

      <div className="relative z-20 max-w-[1400px] mx-auto px-4 md:px-8 w-full">
        {/* Top badge */}
        <FadeInUp>
          <div className="inline-flex items-center gap-2 mb-8 border border-white/10 px-4 py-2">
            <div className="w-2 h-2 bg-[#C41E3A] rounded-full animate-pulse" />
            <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-white/60">Manufacturing Laboratory</span>
          </div>
        </FadeInUp>

        {/* Headline */}
        <FadeInUp delay={0.15}>
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] mb-6 max-w-4xl">
            Where Precision
            <br />
            Meets <span className="text-[#C41E3A] italic">Textile.</span>
          </h1>
        </FadeInUp>

        {/* Subheadline */}
        <FadeInUp delay={0.3}>
          <p className="text-base md:text-lg text-white/50 max-w-xl mb-12 leading-relaxed">
            Technical garment manufacturing engineered to Swiss military specifications.
            Three decades of precision. One relentless standard.
          </p>
        </FadeInUp>

        {/* Metrics row */}
        <FadeInUp delay={0.45}>
          <div className="flex flex-wrap gap-8 md:gap-16 border-t border-white/10 pt-8">
            {METRICS.map((m, i) => (
              <div key={i} className="flex flex-col" data-testid={`hero-metric-${i}`}>
                <span className="font-heading text-4xl md:text-5xl font-semibold text-white">
                  <AnimatedCounter target={m.value} suffix={m.suffix} />
                </span>
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/40 mt-2">{m.label}</span>
              </div>
            ))}
          </div>
        </FadeInUp>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown size={20} className="text-white/30" />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
