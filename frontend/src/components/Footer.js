import React from 'react';

const Footer = () => {
  return (
    <footer data-testid="footer" className="bg-[#09090b] border-t border-white/5 py-12">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 border-2 border-[#C41E3A] flex items-center justify-center">
              <span className="font-heading text-lg font-bold text-[#C41E3A]">Q</span>
            </div>
            <span className="font-heading text-lg tracking-wide text-white">QUALIANCE INTERNATIONAL</span>
          </div>

          {/* Center text */}
          <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-white/30">
            Where Precision Meets Textile &mdash; Since 1994
          </p>

          {/* Right */}
          <p className="font-mono text-[10px] text-white/20">
            &copy; {new Date().getFullYear()} Qualiance International. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
