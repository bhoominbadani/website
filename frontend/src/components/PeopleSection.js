import React from 'react';
import { FadeInUp, SectionLabel, AccentLine, ParallaxImage, StaggerContainer, StaggerItem } from './AnimationWrappers';
import { Heart, Star, GraduationCap } from 'lucide-react';

const INITIATIVES = [
  { icon: Heart, title: 'Healthcare That Comes to You', desc: 'Regular on-site medical camps with qualified doctors, health screenings, and wellness programs for every team member and their families.' },
  { icon: Star, title: 'Every Festival, One Family', desc: 'From Diwali dinners to Pongal celebrations \u2014 we celebrate every festival together. Lucky draws, prizes, and shared meals.' },
  { icon: GraduationCap, title: 'Growing the Next Generation', desc: 'Internship programs, industrial visits for local colleges, and skill development workshops for future talent.' },
];

const PeopleSection = () => {
  return (
    <section id="people" data-testid="people-section" className="relative overflow-hidden" style={{ background: '#FAF8F5', padding: '70px 0 0' }}>
      <div className="container-main">
        <SectionLabel number="11" title="People First" />
        <FadeInUp>
          <AccentLine />
        </FadeInUp>

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center mb-16" style={{ gap: '50px' }}>
          <div>
            <FadeInUp>
              <h2 className="font-display mb-6" style={{ fontSize: '2.8rem', fontWeight: 700, color: '#1C1C1E' }}>
                Behind Every Stitch, a <span style={{ color: '#C8102E' }}>Person.</span>
              </h2>
            </FadeInUp>
            <FadeInUp delay={0.1}>
              <p className="font-body mb-8" style={{ fontSize: '1.1rem', color: '#3A3A3C', lineHeight: 1.85, maxWidth: '680px' }}>
                Our 400+ team members aren't just employees \u2014 they're families, communities, and the heartbeat of everything we create. Their well-being isn't a perk \u2014 it's our manufacturing strategy.
              </p>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              {/* Blockquote */}
              <blockquote className="font-display" style={{
                fontSize: '1.5rem', fontWeight: 600, color: '#1C1C1E',
                borderLeft: '3px solid #C8102E', paddingLeft: '20px', lineHeight: 1.4,
              }}>
                "A cared-for workforce is the foundation of manufacturing excellence."
              </blockquote>
            </FadeInUp>
          </div>
          <FadeInUp delay={0.15}>
            <ParallaxImage
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80"
              alt="Team celebration"
              className="aspect-[4/3]"
            />
          </FadeInUp>
        </div>

        {/* Initiative pillars */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-16">
          {INITIATIVES.map((init, i) => (
            <StaggerItem key={i}>
              <div data-testid={`people-initiative-${i}`} className="card-light h-full" style={{ padding: '0' }}>
                <div className="rounded-t-[10px] overflow-hidden" style={{ height: '200px' }}>
                  <img
                    src={`https://images.unsplash.com/photo-${i === 0 ? '1576091160550-2173dba999ef' : i === 1 ? '1529156069898-49953e39b3ac' : '1523240795612-9a054b0db644'}?auto=format&fit=crop&w=600&q=80`}
                    alt={init.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <init.icon size={20} color="#C8102E" className="mb-3" />
                  <h3 className="font-display mb-2" style={{ fontSize: '1.1rem', fontWeight: 600, color: '#1C1C1E' }}>{init.title}</h3>
                  <p className="font-body" style={{ fontSize: '0.82rem', color: '#6B6B6F', lineHeight: 1.6 }}>{init.desc}</p>
                </div>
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
