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
    <section
      id="hero"
      data-testid="hero-section"
      className="relative flex items-end overflow-hidden"
      style={{ background: '#1C1C1E', minHeight: '100vh', paddingBottom: '50px' }}
    >
      {/* Background image with gradient overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&w=2000&q=80"
          alt="Technical fabric"
          className="w-full h-full object-cover"
          style={{ opacity: 0.35 }}
        />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to bottom, rgba(28,28,30,0.5) 0%, rgba(28,28,30,0.25) 50%, rgba(28,28,30,0.92) 100%)'
        }} />
      </div>

      <div className="relative z-10 container-main w-full">
        {/* Headline */}
        <FadeInUp>
          <h1 className="font-display text-white leading-none mb-6" style={{
            fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
          }}>
            Where Precision
            <br />
            Meets <span style={{ color: '#C8102E' }}>Textile.</span>
          </h1>
        </FadeInUp>

        {/* Subtitle */}
        <FadeInUp delay={0.2}>
          <p className="font-body mb-12" style={{
            fontSize: '1.2rem',
            fontWeight: 300,
            color: 'rgba(255, 255, 255, 0.8)',
            maxWidth: '540px',
            lineHeight: 1.7,
          }}>
            Technical garment manufacturing engineered to Swiss military specifications.
            Three decades of precision. One relentless standard.
          </p>
        </FadeInUp>

        {/* Metrics row */}
        <FadeInUp delay={0.35}>
          <div
            className="flex flex-wrap gap-10 md:gap-16 pt-6"
            style={{ borderTop: '1px solid rgba(255, 255, 255, 0.15)' }}
          >
            {METRICS.map((m, i) => (
              <div key={i} className="flex flex-col" data-testid={`hero-metric-${i}`}>
                <span className="font-display text-white" style={{ fontSize: '1.8rem', fontWeight: 700 }}>
                  <AnimatedCounter target={m.value} suffix={m.suffix} />
                </span>
                <span className="font-mono mt-1" style={{
                  fontSize: '0.72rem',
                  color: 'rgba(255, 255, 255, 0.45)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                }}>
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </FadeInUp>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2"
        >
          <ChevronDown size={18} className="text-white/30" />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
