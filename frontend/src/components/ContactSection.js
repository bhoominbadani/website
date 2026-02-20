import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FadeInUp, SectionLabelLight, AccentLineLight, StaggerContainer, StaggerItem } from './AnimationWrappers';
import { FileText, Package, DollarSign, Send, CheckCircle, Loader2 } from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const FORM_TYPES = [
  { type: 'tech_pack', icon: FileText, title: 'Send Us Your Tech Pack', desc: 'Upload your specifications and we\'ll review feasibility within 48 hours.', cta: 'Submit Tech Pack' },
  { type: 'sample', icon: Package, title: 'Request Sample Development', desc: 'Start with a sample run. We\'ll develop prototypes to your exact requirements.', cta: 'Start Sampling' },
  { type: 'pricing', icon: DollarSign, title: 'Ask Us for Pricing', desc: 'Get competitive quotes for your production runs. MOQ as low as 500 pieces.', cta: 'Get a Quote' },
];

const ContactForm = ({ formType }) => {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await axios.post(`${API}/contact`, { ...formData, type: formType.type });
      setStatus('success');
      setFormData({ name: '', email: '', company: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    } catch (err) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const inputStyle = {
    width: '100%',
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: '#FFFFFF',
    fontFamily: 'var(--font-body)',
    fontSize: '0.85rem',
    padding: '10px 14px',
    borderRadius: '6px',
    outline: 'none',
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2.5" data-testid={`contact-form-${formType.type}`}>
      <input type="text" placeholder="Your Name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} data-testid={`input-name-${formType.type}`} style={inputStyle} />
      <input type="email" placeholder="Email Address" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} data-testid={`input-email-${formType.type}`} style={inputStyle} />
      <input type="text" placeholder="Company Name" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} data-testid={`input-company-${formType.type}`} style={inputStyle} />
      <textarea placeholder="Tell us about your project..." rows={3} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} data-testid={`input-message-${formType.type}`} style={{ ...inputStyle, resize: 'none' }} />
      <button
        type="submit" disabled={status === 'loading'} data-testid={`submit-${formType.type}`}
        className="w-full flex items-center justify-center gap-2 font-mono text-white transition-colors"
        style={{ background: '#C8102E', fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', padding: '12px', borderRadius: '6px', border: 'none', cursor: 'pointer', opacity: status === 'loading' ? 0.6 : 1 }}
      >
        {status === 'loading' && <Loader2 size={13} className="animate-spin" />}
        {status === 'success' && <CheckCircle size={13} />}
        {status === 'success' ? 'Submitted!' : formType.cta}
        {status === 'idle' && <Send size={11} />}
      </button>
    </form>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" data-testid="contact-section" className="relative overflow-hidden" style={{ background: '#1C1C1E', padding: '70px 0 60px' }}>
      <div className="container-main relative z-10">
        <SectionLabelLight number="12" title="Let's Work Together" />
        <FadeInUp>
          <AccentLineLight />
          <h2 className="font-display text-white mb-3 text-center" style={{ fontSize: '3.2rem', fontWeight: 700 }}>
            Your <span style={{ color: '#C8102E' }}>Specification</span> is Our Starting Point.
          </h2>
          <p className="font-body text-center mx-auto mb-14" style={{ fontSize: '1.1rem', fontWeight: 300, color: 'rgba(255,255,255,0.55)', maxWidth: '600px' }}>
            Whether you're ready to submit a tech pack, request a sample, or explore pricing — we're ready to talk.
          </p>
        </FadeInUp>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {FORM_TYPES.map((ft, i) => (
            <StaggerItem key={i}>
              <div className="cta-card h-full flex flex-col" style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                padding: '2rem',
              }}>
                {/* Icon */}
                <div className="mb-5 flex items-center justify-center" style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(200,16,46,0.15)' }}>
                  <ft.icon size={20} color="#C8102E" />
                </div>
                <h3 className="font-display text-white mb-2" style={{ fontSize: '1.1rem', fontWeight: 600 }}>{ft.title}</h3>
                <p className="font-body mb-5" style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)' }}>{ft.desc}</p>
                <div className="mt-auto">
                  <ContactForm formType={ft} />
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Footer bar */}
        <FadeInUp delay={0.3}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mt-16 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="flex items-center gap-6">
              <div>
                <span className="font-mono block" style={{ fontSize: '0.6rem', color: '#C8102E', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '4px' }}>Corporate Office</span>
                <p className="font-body" style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.6)' }}>Mumbai, Maharashtra</p>
              </div>
              <div>
                <span className="font-mono block" style={{ fontSize: '0.6rem', color: '#C8102E', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '4px' }}>Manufacturing</span>
                <p className="font-body" style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.6)' }}>Tirupur, Tamil Nadu</p>
              </div>
            </div>
            <span className="font-display text-white" style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase' }}>QUALIANCE</span>
          </div>
        </FadeInUp>
      </div>
      <div className="section-number" style={{ color: 'rgba(255,255,255,0.03)' }}>12</div>
    </section>
  );
};

export default ContactSection;
