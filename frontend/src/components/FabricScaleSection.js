import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeInUp, SlideInLeft, SectionLabel } from './AnimationWrappers';

const KNIT_FABRICS = [
  { level: 1, name: 'Cotton Single Jersey', gsm: '120-180', handling: 'Standard', desc: 'Basic circular knit. Consistent tension, minimal curl management. Entry-level complexity.' },
  { level: 2, name: 'Piqué / Interlock', gsm: '180-240', handling: 'Standard', desc: 'Double-knit structure. Requires balanced feed for dimensional stability.' },
  { level: 3, name: 'French Terry / Fleece', gsm: '240-350', handling: 'Moderate', desc: 'Loop-back construction. Napping control critical. Shrinkage management required.' },
  { level: 4, name: 'Rib Knit / Ponte', gsm: '200-320', handling: 'Moderate', desc: 'High elasticity. Pattern matching across seams. Controlled stretch during cutting.' },
  { level: 5, name: 'Spacer / 3D Mesh', gsm: '200-400', handling: 'High', desc: 'Three-dimensional knit. Specialized needle plates. Thermal bonding required at seams.' },
  { level: 6, name: 'Warp Knit / Tricot', gsm: '80-200', handling: 'High', desc: 'Directional stretch patterns. High-speed sewing with differential feed essential.' },
  { level: 7, name: 'Aramid / Kevlar Knits', gsm: '180-340', handling: 'Extreme', desc: 'Ballistic-grade fibers. Specialized cutting tools. Heat-resistant thread required.' },
];

const WOVEN_FABRICS = [
  { level: 1, name: 'Cotton Poplin / Chambray', gsm: '90-150', handling: 'Standard', desc: 'Plain weave. Consistent grain. Standard sewing parameters.' },
  { level: 2, name: 'Twill / Canvas', gsm: '180-320', handling: 'Standard', desc: 'Diagonal weave pattern. Heavier needle gauges. Consistent seam allowance critical.' },
  { level: 3, name: 'Ripstop Nylon', gsm: '40-120', handling: 'Moderate', desc: 'Grid reinforcement pattern. Low friction sewing. Precise heat-cutting for edge sealing.' },
  { level: 4, name: 'Taslan / Micro-fiber', gsm: '80-160', handling: 'Moderate', desc: 'Air-textured surface. Requires Teflon presser feet. Static control during cutting.' },
  { level: 5, name: 'Softshell / Bonded', gsm: '200-400', handling: 'High', desc: 'Multi-layer bonded construction. Delamination risk. Specialized bonding adhesives.' },
  { level: 6, name: 'Gore-Tex / eVent', gsm: '120-280', handling: 'High', desc: 'Membrane fabrics. Seam sealing mandatory. No pin holes tolerated. ±0.5mm seam accuracy.' },
  { level: 7, name: 'PTFE Membrane Composites', gsm: '150-350', handling: 'Extreme', desc: 'Chemical-resistant membranes. Cleanroom assembly. Ultrasonic welding required.' },
];

const FabricScaleSection = () => {
  const [activeTab, setActiveTab] = useState('knit');
  const [activeLevel, setActiveLevel] = useState(4);
  const fabrics = activeTab === 'knit' ? KNIT_FABRICS : WOVEN_FABRICS;
  const activeFabric = fabrics.find(f => f.level === activeLevel);

  const getBarColor = (level) => {
    if (level <= 2) return '#22c55e';
    if (level <= 4) return '#eab308';
    if (level <= 5) return '#f97316';
    return '#C41E3A';
  };

  return (
    <section id="fabric-scale" data-testid="fabric-scale-section" className="section-dark noise-overlay relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
        <SlideInLeft>
          <SectionLabel number="04" title="Material Mastery" />
        </SlideInLeft>

        <FadeInUp>
          <h2 className="font-heading text-4xl md:text-6xl font-semibold leading-tight mb-4">
            The Fabric Complexity <span className="text-[#C41E3A] italic">Scale.</span>
          </h2>
          <p className="text-white/50 text-base max-w-xl mb-12">
            From basic cotton jerseys to PTFE membrane composites — 7 levels of manufacturing complexity, all under one roof.
          </p>
        </FadeInUp>

        {/* Tabs */}
        <FadeInUp delay={0.1}>
          <div className="flex gap-1 mb-12">
            {['knit', 'woven'].map(tab => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); setActiveLevel(4); }}
                data-testid={`fabric-tab-${tab}`}
                className={`font-mono text-xs tracking-[0.15em] uppercase px-6 py-3 transition-colors duration-300 ${
                  activeTab === tab
                    ? 'bg-[#C41E3A] text-white'
                    : 'bg-white/5 text-white/40 hover:text-white hover:bg-white/10'
                }`}
              >
                {tab} Fabrics
              </button>
            ))}
          </div>
        </FadeInUp>

        {/* Interactive Scale */}
        <FadeInUp delay={0.2}>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
            {/* Levels */}
            <div className="space-y-2">
              {fabrics.map((f) => (
                <motion.button
                  key={f.level}
                  onClick={() => setActiveLevel(f.level)}
                  data-testid={`fabric-level-${f.level}`}
                  className={`w-full text-left flex items-center gap-4 p-4 transition-all duration-300 group ${
                    activeLevel === f.level
                      ? 'bg-white/10 border border-white/10'
                      : 'bg-transparent hover:bg-white/5 border border-transparent'
                  }`}
                  whileHover={{ x: 4 }}
                >
                  <span className="font-mono text-xs text-white/30 w-8">L{f.level}</span>
                  <div className="flex-1">
                    <span className={`text-sm font-medium ${activeLevel === f.level ? 'text-white' : 'text-white/60'}`}>
                      {f.name}
                    </span>
                  </div>
                  <div className="w-20 h-2 rounded-full overflow-hidden bg-white/5">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: getBarColor(f.level) }}
                      initial={{ width: 0 }}
                      animate={{ width: `${(f.level / 7) * 100}%` }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                  <span className="font-mono text-[10px] text-white/30 w-20 text-right">{f.gsm} gsm</span>
                </motion.button>
              ))}
            </div>

            {/* Detail panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeTab}-${activeLevel}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 md:p-10"
                data-testid="fabric-detail-panel"
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="font-heading text-6xl font-light text-[#C41E3A]/20">L{activeFabric?.level}</span>
                  <div>
                    <span
                      className="font-mono text-[10px] tracking-[0.2em] uppercase px-2 py-1 rounded-sm"
                      style={{ background: getBarColor(activeFabric?.level), color: activeFabric?.level >= 5 ? 'white' : '#18181b' }}
                    >
                      {activeFabric?.handling} Handling
                    </span>
                  </div>
                </div>

                <h3 className="font-heading text-2xl md:text-3xl font-semibold text-white mb-4">{activeFabric?.name}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-8">{activeFabric?.desc}</p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-4">
                    <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-white/30 block mb-1">GSM Range</span>
                    <span className="font-mono text-lg text-white">{activeFabric?.gsm}</span>
                  </div>
                  <div className="bg-white/5 p-4">
                    <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-white/30 block mb-1">Complexity</span>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: getBarColor(activeFabric?.level) }}
                          initial={{ width: 0 }}
                          animate={{ width: `${(activeFabric?.level / 7) * 100}%` }}
                          transition={{ duration: 0.8 }}
                        />
                      </div>
                      <span className="font-mono text-xs text-white/50">{activeFabric?.level}/7</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </FadeInUp>

        {/* Bottom stats */}
        <FadeInUp delay={0.3}>
          <div className="flex flex-wrap gap-8 md:gap-16 border-t border-white/10 mt-16 pt-8">
            <div>
              <span className="font-heading text-3xl font-semibold text-white">14</span>
              <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-white/40 block mt-1">Fabric Categories</span>
            </div>
            <div>
              <span className="font-heading text-3xl font-semibold text-white">L1–L7</span>
              <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-white/40 block mt-1">Full Complexity Range</span>
            </div>
            <div>
              <span className="font-heading text-3xl font-semibold text-white">30+</span>
              <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-white/40 block mt-1">Years Material Handling</span>
            </div>
          </div>
        </FadeInUp>
      </div>
      <div className="section-number">04</div>
    </section>
  );
};

export default FabricScaleSection;
