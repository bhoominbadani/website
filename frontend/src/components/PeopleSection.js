import React from 'react';
import { FadeInUp, SlideInLeft, SectionLabel, ParallaxImage, StaggerContainer, StaggerItem } from './AnimationWrappers';
import { Heart, Star, GraduationCap } from 'lucide-react';

const INITIATIVES = [
  {
    icon: Heart,
    title: 'Healthcare That Comes to You',
    desc: 'Regular on-site medical camps with qualified doctors, health screenings, and wellness programs for every team member and their families.',
  },
  {
    icon: Star,
    title: 'Every Festival, One Family',
    desc: 'From Diwali dinners to Pongal celebrations — we celebrate every festival together. Lucky draws, prizes, and shared meals that build bonds beyond the production floor.',
  },
  {
    icon: GraduationCap,
    title: 'Growing the Next Generation',
    desc: 'Internship programs, industrial visits for local colleges, and skill development workshops. We invest in the future of textile manufacturing talent.',
  },
];

const PeopleSection = () => {
  return (
    <section id="people" data-testid="people-section" className="section-light relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <SlideInLeft>
          <SectionLabel number="11" title="People First" light />
        </SlideInLeft>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          <div>
            <FadeInUp>
              <h2 className="font-heading text-4xl md:text-6xl font-semibold text-[#18181b] leading-tight mb-6">
                Behind Every Stitch,
                <br />
                a <span className="text-[#C41E3A] italic">Person.</span>
              </h2>
            </FadeInUp>
            <FadeInUp delay={0.15}>
              <p className="text-[#18181b]/50 text-base leading-relaxed">
                Our 400+ team members aren't just employees — they're families, communities, and the heartbeat of everything we create. We believe a positive, cared-for workforce is the foundation of manufacturing excellence. Their well-being isn't a perk — it's our manufacturing strategy.
              </p>
            </FadeInUp>
          </div>
          <FadeInUp delay={0.2}>
            <ParallaxImage
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80"
              alt="Team celebration"
              className="aspect-[4/3] rounded-sm"
            />
          </FadeInUp>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INITIATIVES.map((init, i) => (
            <StaggerItem key={i}>
              <div
                data-testid={`people-initiative-${i}`}
                className="bg-white p-8 border border-[#18181b]/5 hover:border-[#C41E3A]/20 transition-all duration-300 hover:-translate-y-1 h-full"
              >
                <init.icon size={24} strokeWidth={1.5} className="text-[#C41E3A] mb-6" />
                <h3 className="font-heading text-xl font-semibold text-[#18181b] mb-3">{init.title}</h3>
                <p className="text-[#18181b]/40 text-sm leading-relaxed">{init.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
      <div className="section-number">11</div>
    </section>
  );
};

export default PeopleSection;
