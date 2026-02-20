import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FadeInUp, SlideInLeft, SectionLabel, StaggerContainer, StaggerItem } from './AnimationWrappers';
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

  return (
    <form onSubmit={handleSubmit} className="space-y-3" data-testid={`contact-form-${formType.type}`}>
      <input
        type="text"
        placeholder="Your Name"
        required
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        data-testid={`input-name-${formType.type}`}
        className="w-full bg-white/5 border border-white/10 text-white text-sm px-4 py-3 placeholder:text-white/25 focus:border-[#C41E3A]/50 focus:outline-none transition-colors"
      />
      <input
        type="email"
        placeholder="Email Address"
        required
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        data-testid={`input-email-${formType.type}`}
        className="w-full bg-white/5 border border-white/10 text-white text-sm px-4 py-3 placeholder:text-white/25 focus:border-[#C41E3A]/50 focus:outline-none transition-colors"
      />
      <input
        type="text"
        placeholder="Company Name"
        value={formData.company}
        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
        data-testid={`input-company-${formType.type}`}
        className="w-full bg-white/5 border border-white/10 text-white text-sm px-4 py-3 placeholder:text-white/25 focus:border-[#C41E3A]/50 focus:outline-none transition-colors"
      />
      <textarea
        placeholder="Tell us about your project..."
        rows={3}
        value={formData.message}
        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        data-testid={`input-message-${formType.type}`}
        className="w-full bg-white/5 border border-white/10 text-white text-sm px-4 py-3 placeholder:text-white/25 focus:border-[#C41E3A]/50 focus:outline-none transition-colors resize-none"
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        data-testid={`submit-${formType.type}`}
        className="w-full bg-[#C41E3A] text-white text-xs font-mono uppercase tracking-wider py-3 hover:bg-[#a01830] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {status === 'loading' && <Loader2 size={14} className="animate-spin" />}
        {status === 'success' && <CheckCircle size={14} />}
        {status === 'success' ? 'Submitted!' : formType.cta}
        {status === 'idle' && <Send size={12} />}
      </button>
    </form>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" data-testid="contact-section" className="section-dark noise-overlay relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
        <SlideInLeft>
          <SectionLabel number="12" title="Let's Work Together" />
        </SlideInLeft>

        <FadeInUp>
          <h2 className="font-heading text-4xl md:text-6xl font-semibold leading-tight mb-4">
            Your Next Step
            <br />
            Starts <span className="text-[#C41E3A] italic">Here.</span>
          </h2>
          <p className="text-white/50 text-base max-w-xl mb-16">
            Whether you're ready to submit a tech pack, request a sample, or explore pricing — we're ready to talk.
          </p>
        </FadeInUp>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FORM_TYPES.map((ft, i) => (
            <StaggerItem key={i}>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 h-full flex flex-col">
                <ft.icon size={24} strokeWidth={1.5} className="text-[#C41E3A] mb-6" />
                <h3 className="font-heading text-xl font-semibold text-white mb-2">{ft.title}</h3>
                <p className="text-white/40 text-xs mb-6">{ft.desc}</p>
                <div className="mt-auto">
                  <ContactForm formType={ft} />
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Contact Info */}
        <FadeInUp delay={0.3}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-20 pt-12 border-t border-white/10">
            <div>
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#C41E3A] block mb-3">Corporate Office</span>
              <p className="text-white/70 text-sm leading-relaxed">
                Mumbai, Maharashtra, India
                <br />
                <span className="text-white/40">contact@qualiance.com</span>
              </p>
            </div>
            <div>
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#C41E3A] block mb-3">Manufacturing Facility</span>
              <p className="text-white/70 text-sm leading-relaxed">
                Tirupur, Tamil Nadu, India
                <br />
                <span className="text-white/40">factory@qualiance.com</span>
              </p>
            </div>
          </div>
        </FadeInUp>

        {/* Product categories */}
        <FadeInUp delay={0.4}>
          <div className="flex flex-wrap gap-2 mt-12">
            {['Military & Defense', 'Technical Outerwear', 'Workwear & PPE', 'Activewear', 'Sun-Protective', 'Hi-Visibility'].map((cat, i) => (
              <span key={i} className="font-mono text-[9px] tracking-[0.1em] uppercase border border-white/10 px-3 py-1.5 text-white/40">
                {cat}
              </span>
            ))}
          </div>
        </FadeInUp>
      </div>
      <div className="section-number">12</div>
    </section>
  );
};

export default ContactSection;
