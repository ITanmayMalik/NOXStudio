import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'After Hours', path: 'https://www.noxafterhours.com', external: true },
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
        <Link to="/" className="flex items-center group w-[70px] md:w-[90px] h-[70px] md:h-[90px] relative" aria-label="Home">
          <img 
            src="/noxstudiologo.png" 
            alt="NOX. STUDIO Logo" 
            width={90}
            height={90}
            fetchPriority="high"
            style={{ width: '90px', height: '90px', objectFit: 'contain' }}
            className="flex-shrink-0 transition-transform duration-500 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.filter(l => l.path !== '/contact').map((link) => {
            const isActive = location.pathname === link.path;
            if (link.external) {
              return (
                <a
                  key={link.path}
                  href={link.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative text-[10px] font-bold tracking-[0.2em] uppercase transition-all font-sans opacity-80 hover:opacity-100 flex items-center gap-0.5"
                >
                  {link.name}
                  <span className="text-[9px] translate-y-[-1px]">↗</span>
                </a>
              );
            }
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative text-[10px] font-bold tracking-[0.2em] uppercase transition-all font-sans hover:opacity-100 ${
                  isActive ? 'opacity-100' : 'opacity-80'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div 
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 w-full h-[1px] bg-studio-text" 
                  />
                )}
              </Link>
            );
          })}
          
          <Link
            to="/contact"
            className="btn-primary py-3 px-6 text-[9px] group"
          >
            Get a Quote
            <span className="absolute inset-0 bg-pastel-amber opacity-0 group-hover:opacity-20 transition-opacity"></span>
          </Link>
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
                if (link.external) {
                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <a
                        href={link.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-4xl font-bold tracking-tighter transition-all opacity-80 hover:opacity-100 flex items-center gap-2"
                      >
                        {link.name}
                        <span className="text-2xl opacity-60">↗</span>
                      </a>
                    </motion.div>
                  );
                }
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
                        isActive ? 'opacity-100 pl-4 border-l-4 border-studio-text' : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="space-y-4 pt-12 border-t border-studio-line">
              <p className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-80">Contact Studio</p>
              <p className="text-sm font-medium">info@noxstdio.com</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
