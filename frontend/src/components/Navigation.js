import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'fabric-scale', label: 'Materials' },
  { id: 'products', label: 'Products' },
  { id: 'government', label: 'Government' },
  { id: 'sustainability', label: 'Sustainability' },
  { id: 'contact', label: 'Contact' },
];

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = NAV_ITEMS.map(item => document.getElementById(item.id));
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i] && sections[i].getBoundingClientRect().top <= 200) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        data-testid="main-navigation"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          background: 'rgba(28, 28, 30, 0.92)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
          height: '60px',
        }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        <div className="container-main flex items-center justify-between h-full">
          {/* Logo */}
          <button onClick={() => scrollTo('hero')} className="flex items-center gap-2" data-testid="nav-logo">
            <span className="font-display text-[0.78rem] font-bold tracking-[0.3em] uppercase text-white">
              QUALIANCE
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                data-testid={`nav-${item.id}`}
                className="px-3 py-2 font-mono text-[0.62rem] font-medium tracking-[0.12em] uppercase transition-colors duration-300"
                style={{
                  color: activeSection === item.id ? '#FFFFFF' : 'rgba(255, 255, 255, 0.55)',
                  borderBottom: activeSection === item.id ? '2px solid #C8102E' : '2px solid transparent',
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => scrollTo('contact')}
              data-testid="nav-cta"
              className="hidden md:flex items-center gap-2 px-5 py-2 text-white text-[0.62rem] font-mono font-medium uppercase tracking-[0.12em] rounded transition-colors"
              style={{ background: '#C8102E' }}
            >
              Get in Touch <ChevronRight size={12} />
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-white"
              data-testid="mobile-menu-toggle"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 pt-[60px]"
            style={{ background: 'rgba(28, 28, 30, 0.98)', backdropFilter: 'blur(24px)' }}
            data-testid="mobile-menu"
          >
            <div className="flex flex-col items-center gap-1 py-8">
              {NAV_ITEMS.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => scrollTo(item.id)}
                  data-testid={`mobile-nav-${item.id}`}
                  className="w-full text-center py-4 font-display text-lg tracking-wide"
                  style={{ color: activeSection === item.id ? '#C8102E' : 'rgba(255, 255, 255, 0.7)' }}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
