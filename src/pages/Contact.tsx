import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, MapPin, Phone, Mail, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function Contact() {
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('loading');
    
    const formData = new FormData(e.currentTarget);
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
        setErrorMessage(data.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setFormStatus('error');
      setErrorMessage('Failed to connect to the server. Check your internet connection.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-[1440px] mx-auto min-h-screen border-x border-studio-line"
    >
      <section className="grid grid-cols-1 md:grid-cols-12 border-b border-studio-line">
        {/* Contact Info */}
        <div className="md:col-span-5 block-container md:border-r py-20 md:py-32 flex flex-col justify-center">
          <h1 className="text-xs font-mono uppercase tracking-[0.4em] opacity-60 mb-12 font-bold">Connect</h1>
          <h2 className="text-4xl md:text-7xl font-bold tracking-tight mb-20 lowercase">
            ready to start <br />
            <span className="text-studio-line-dark">your project?</span>
          </h2>

          <div className="space-y-12">
            <div className="flex gap-6 items-start">
              <div className="w-10 h-10 border border-studio-line flex items-center justify-center flex-shrink-0">
                <MapPin size={18} strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="text-[10px] font-mono uppercase tracking-widest opacity-60 mb-2 text-studio-text font-bold">Where we are</h4>
                <p className="text-sm font-medium">Calgary & Edmonton, Alberta</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="w-10 h-10 border border-studio-line flex items-center justify-center flex-shrink-0">
                <Mail size={18} strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="text-[10px] font-mono uppercase tracking-widest opacity-60 mb-2 text-studio-text font-bold">Email us</h4>
                <p className="text-sm font-medium">info@noxstdio.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="md:col-span-7 bg-black/5 block-container py-20 md:py-32 selection:bg-black selection:text-white">
          {formStatus === 'success' ? (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-xl mx-auto flex flex-col items-center justify-center text-center space-y-6 py-20"
            >
              <div className="w-20 h-20 border border-black flex items-center justify-center">
                <CheckCircle2 size={40} strokeWidth={1} />
              </div>
              <h3 className="text-2xl font-bold lowercase tracking-tight">Message Received</h3>
              <p className="text-xs font-mono uppercase tracking-widest opacity-60 max-w-xs leading-relaxed">
                Thank you for reaching out. A studio representative will contact you shortly.
              </p>
              <button 
                onClick={() => setFormStatus('idle')}
                className="text-[10px] font-mono uppercase tracking-widest border-b border-black pb-1 hover:opacity-60 transition-opacity"
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-12">
              {formStatus === 'error' && (
                <div className="p-4 border border-red-200 bg-red-50 text-red-600 flex items-center gap-3 text-xs font-bold uppercase tracking-wider">
                  <AlertCircle size={16} />
                  {errorMessage}
                </div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-2 border-b border-studio-line pb-2 focus-within:border-studio-text transition-colors">
                  <label className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-60 font-bold">Your Name</label>
                  <input 
                    name="name"
                    type="text" 
                    required
                    placeholder="E.G. JOHN SMITH"
                    className="w-full bg-transparent border-none outline-none text-sm placeholder:opacity-50 uppercase tracking-widest font-bold"
                  />
                </div>
                <div className="space-y-2 border-b border-studio-line pb-2 focus-within:border-studio-text transition-colors">
                  <label className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-60 font-bold">Company</label>
                  <input 
                    name="company"
                    type="text" 
                    placeholder="E.G. LOCAL COFFEE SHOP"
                    className="w-full bg-transparent border-none outline-none text-sm placeholder:opacity-50 uppercase tracking-widest font-bold"
                  />
                </div>
              </div>

              <div className="space-y-2 border-b border-studio-line pb-2 focus-within:border-studio-text transition-colors">
                <label className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-60 font-bold">Email Address</label>
                <input 
                  name="email"
                  type="email" 
                  required
                  placeholder="MAIL@DOMAIN.COM"
                  className="w-full bg-transparent border-none outline-none text-sm placeholder:opacity-50 uppercase tracking-widest font-bold"
                />
              </div>

              <div className="space-y-2 border-b border-studio-line pb-2 focus-within:border-studio-text transition-colors">
                <label className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-60 font-bold">What do you need help with?</label>
                <textarea 
                  name="message"
                  required
                  rows={4}
                  placeholder="TELL US ABOUT YOUR PROJECT GOALS..."
                  className="w-full bg-transparent border-none outline-none text-sm placeholder:opacity-50 uppercase tracking-widest resize-none font-bold"
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={formStatus === 'loading'}
                className="group w-full md:w-auto px-12 py-6 bg-studio-text text-studio-bg flex items-center justify-between gap-6 uppercase block text-xs font-bold transition-all hover:bg-studio-line-dark disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {formStatus === 'loading' ? (
                  <>
                    Sending...
                    <Loader2 size={14} className="animate-spin" />
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Local Focus Map Indicator */}
      {/* <section className="relative h-[400px] border-b border-studio-line overflow-hidden grayscale bg-studio-line/20">
         <div className="absolute inset-0 studio-grid opacity-30" />
         <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center relative">
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-10 pointer-events-none">
                  {[...Array(20)].map((_, i) => (
                    <div key={i} className="absolute inset-0 border border-studio-text rounded-full" style={{ transform: `scale(${i * 0.1})` }} />
                  ))}
               </div>
               <h3 className="font-mono text-xl tracking-[0.8em] uppercase opacity-20 relative z-10">
                  Western Canada Focus
               </h3>
               <p className="font-mono text-[10px] uppercase tracking-[0.5em] opacity-20 mt-4 relative z-10">
                  Latitude: 51.0447° N / 53.5461° N
               </p>
            </div>
         </div>
      </section> }*/
    </motion.div>
  );
}
