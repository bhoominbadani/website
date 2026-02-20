import React from 'react';

const Footer = () => {
  return (
    <footer data-testid="footer" style={{ background: '#1C1C1E', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '20px 0' }}>
      <div className="container-main flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-display text-white" style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase' }}>
          QUALIANCE INTERNATIONAL
        </span>
        <p className="font-mono" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em' }}>
          &copy; {new Date().getFullYear()} Qualiance International. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
