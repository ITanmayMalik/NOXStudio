import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Contact', path: '/contact' },
];


export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Lock scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  return (
    <nav className="sticky top-0 z-50 bg-studio-bg border-b border-studio-line h-24 flex items-center">
      <div className="max-w-[1440px] mx-auto w-full flex items-center justify-between px-6 md:px-10">
        <Link to="/" className="flex items-center group">
          <motion.img 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.5 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            src="/noxstudiologo.png" 
            alt="NOX. STUDIO Logo" 
            className="h-[70px] md:h-[90px] w-auto object-contain flex-shrink-0"
            referrerPolicy="no-referrer"
          />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 md:gap-12">
          {NAV_LINKS.map((link) => {
            const isActive = location.pathname === link.path;
            const isContact = link.path === '/contact';
            
            if (isContact) {
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className="bg-studio-text text-studio-bg px-4 py-1.5 text-[11px] font-bold tracking-widest uppercase hover:bg-studio-line-dark transition-colors"
                >
                  Contact
                </Link>
              );
            }

            return (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[11px] font-bold tracking-widest uppercase transition-opacity ${
                  isActive ? 'opacity-100 underline decoration-2 underline-offset-[12px]' : 'opacity-90 hover:opacity-100 hover:underline hover:decoration-2 hover:underline-offset-[12px]'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-studio-text transition-opacity hover:opacity-70"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 top-24 z-40 bg-studio-bg md:hidden block-container border-t border-studio-line flex flex-col justify-between py-20"
          >
            <div className="flex flex-col gap-12">
              {NAV_LINKS.map((link, i) => {
                const isActive = location.pathname === link.path;
                return (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      to={link.path}
                      className={`text-4xl font-bold tracking-tighter transition-all ${
                        isActive ? 'opacity-100 pl-4 border-l-4 border-studio-text' : 'opacity-40 hover:opacity-100'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="space-y-4 pt-12 border-t border-studio-line">
              <p className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-40">Contact Studio</p>
              <p className="text-sm font-medium">info@noxstdio.com</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
