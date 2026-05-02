import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';


export default function Contact() {
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const validateForm = (data: FormData): boolean => {
    const errors: Record<string, string> = {};
    const name = data.get('name') as string;
    const email = data.get('email') as string;
    const message = data.get('message') as string;

    if (!name || name.trim().length < 2) {
      errors.name = 'Full name required';
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Valid email required';
    }
    if (!message || message.trim().length < 10) {
      errors.message = 'Please provide more detail';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('loading');
    setFieldErrors({});
    
    const formData = new FormData(e.currentTarget);
    if (!validateForm(formData)) {
      setFormStatus('idle');
      return;
    }

    formData.append('access_key', 'b7866318-e4c9-40db-870b-63e4ea759b14');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      const data = await response.json();

      if (data.success) {
        setFormStatus('success');
        (e.target as HTMLFormElement).reset();
      } else {
        setFormStatus('error');
        setErrorMessage(data.message || 'Something went wrong.');
      }
    } catch (error) {
      setFormStatus('error');
      setErrorMessage('Network connection failed.');
    }
  };

  return (
    <PageTransition className="max-w-[1440px] mx-auto border-x border-studio-line font-sans">
      <SEO 
        title="Contact NOX Studio | Branded Design Inquiries"
        description="Ready to start your branding or web project? Contact NOX Studio in Calgary for a custom quote. We respond to all Alberta inquiries within 48-72 hours."
        canonical="https://www.noxstdio.com/contact"
      />
      {/* Header */}
      <section className="block-container border-b border-studio-line pt-32 pb-32 bg-pastel-purple/5">
        <div className="max-w-4xl">
          <h1 className="text-xs font-mono uppercase tracking-[0.4em] opacity-60 mb-12 font-bold">Inquire</h1>
          <h2 className="text-5xl md:text-8xl font-display font-bold leading-[1] tracking-tight uppercase mb-8">
            Ready <span className="text-studio-line-dark italic font-bold">to</span> start <br />
            your project?
          </h2>
          <p className="text-xl md:text-2xl max-w-2xl leading-relaxed opacity-70 font-medium">
            We work with and around your budget to provide high-end results.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-studio-line border-b border-studio-line">
        {/* Form Section */}
        <div className="md:col-span-7 block-container bg-pastel-blue/5">
          {formStatus === 'success' ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-24 text-center bg-pastel-green/10"
            >
              <CheckCircle2 size={48} className="mx-auto mb-6 text-green-500" />
              <h3 className="text-2xl font-display font-bold uppercase mb-4">Transmission Received</h3>
              <p className="text-sm opacity-60 font-medium mb-8">We will review your project and get back to you within one business day.</p>
              <button onClick={() => setFormStatus('idle')} className="btn-secondary">Send Another</button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-2 border-b border-studio-line pb-4 focus-within:border-pastel-blue-muted transition-colors transition-all duration-300">
                  <label className="text-[10px] font-mono uppercase tracking-widest opacity-50 font-bold">Your Name</label>
                  <input name="name" type="text" placeholder="John Doe" className="w-full bg-transparent outline-none text-sm font-bold uppercase" />
                  {fieldErrors.name && <p className="text-[8px] text-red-500 font-bold uppercase">{fieldErrors.name}</p>}
                </div>
                <div className="space-y-2 border-b border-studio-line pb-4 focus-within:border-pastel-purple-muted transition-colors">
                  <label className="text-[10px] font-mono uppercase tracking-widest opacity-50 font-bold">Email</label>
                  <input name="email" type="email" placeholder="john@example.com" className="w-full bg-transparent outline-none text-sm font-bold uppercase" />
                  {fieldErrors.email && <p className="text-[8px] text-red-500 font-bold uppercase">{fieldErrors.email}</p>}
                </div>
              </div>

              <div className="space-y-2 border-b border-studio-line pb-4 focus-within:border-pastel-green-muted transition-colors">
                <label className="text-[10px] font-mono uppercase tracking-widest opacity-50 font-bold">Project Category</label>
                <select name="category" className="w-full bg-transparent outline-none text-sm font-bold uppercase">
                  <option>Branding</option>
                  <option>Website Engineering</option>
                  <option>Content / UGC</option>
                  <option>Managed Hosting</option>
                  <option>Other / Custom</option>
                </select>
              </div>

              <div className="space-y-2 border-b border-studio-line pb-4 focus-within:border-pastel-rose-muted transition-colors">
                <label className="text-[10px] font-mono uppercase tracking-widest opacity-50 font-bold">Message</label>
                <textarea name="message" rows={4} placeholder="Describe your objectives..." className="w-full bg-transparent outline-none text-sm font-bold uppercase resize-none h-32" />
                {fieldErrors.message && <p className="text-[8px] text-red-500 font-bold uppercase">{fieldErrors.message}</p>}
              </div>

              <button type="submit" disabled={formStatus === 'loading'} className="btn-primary w-full md:w-auto">
                {formStatus === 'loading' ? 'Transmitting...' : 'Send Inquiry'} <Send size={14} />
              </button>
            </form>
          )}
        </div>

        {/* Sidebar Info */}
        <div className="md:col-span-5 flex flex-col divide-y divide-studio-line">
          <div className="block-container bg-pastel-amber/5">
            <h4 className="text-[10px] font-mono uppercase tracking-widest opacity-50 mb-8 font-bold">Direct Channels</h4>
            <div className="space-y-12">
              <a href="mailto:info@noxstdio.com" className="block group">
                <p className="text-[10px] uppercase opacity-40 mb-1 font-bold">Email</p>
                <p className="text-xl font-display font-medium border-b border-transparent group-hover:border-studio-text inline-block">info@noxstdio.com</p>
              </a>
            </div>
          </div>

          <div className="block-container bg-studio-text text-studio-bg selection:bg-white! selection:text-black!">
            <h4 className="text-[10px] font-mono uppercase tracking-widest opacity-50 mb-8 font-bold">Studio Ethics</h4>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="text-xs font-mono opacity-40">01</div>
                <p className="text-sm font-medium leading-relaxed">No pressure sales. Only pure strategic consultation.</p>
              </div>
              <div className="flex gap-4">
                <div className="text-xs font-mono opacity-40">02</div>
                <p className="text-sm font-medium leading-relaxed">Fast response commitment. Expect a reply within 48 - 72 hours.</p>
              </div>
              <div className="flex gap-4">
                <div className="text-xs font-mono opacity-40">03</div>
                <p className="text-sm font-medium leading-relaxed">Strict confidentiality. Your project data is safe with us.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map/Location Section Placeholder */}
      <section className="h-64 border-b border-studio-line flex items-center justify-center bg-pastel-blue/10 overflow-hidden relative">
        <div className="absolute inset-0 studio-grid opacity-10"></div>
        <div className="relative text-center">
          <MapPin size={32} className="mx-auto mb-4 opacity-20" />
          <p className="text-[10px] font-mono uppercase tracking-widest font-bold">Based in Calgary, AB / Serving Global Markets</p>
        </div>
      </section>
    </PageTransition>
  );
}
