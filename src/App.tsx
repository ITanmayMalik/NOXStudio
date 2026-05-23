/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */


import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { motion, AnimatePresence } from 'motion/react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import BackToTop from './components/BackToTop';

// Lazy load pages for better performance
import Home from './pages/Home';
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Contact = lazy(() => import('./pages/Contact'));
const Terms = lazy(() => import('./pages/Terms'));
const Privacy = lazy(() => import('./pages/Privacy'));
const AcceptableUse = lazy(() => import('./pages/AcceptableUse'));
const CookieNotice = lazy(() => import('./pages/CookieNotice'));

// Loading fallback
const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-black/10 border-t-black rounded-full animate-spin" />
  </div>
);

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <Routes location={location}>
      <Route path="/" element={<Home />} />
      <Route 
        path="*" 
        element={
          <AnimatePresence mode="wait">
            <div key={location.pathname} className="w-full">
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/about" element={<About />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/portfolio" element={<Portfolio />} />
                  <Route path="/portfolio/:id" element={<ProjectDetail />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/terms" element={<Terms />} />
                  <Route path="/privacy" element={<Privacy />} />
                  <Route path="/acceptable-use" element={<AcceptableUse />} />
                  <Route path="/cookie-notice" element={<CookieNotice />} />
                </Routes>
              </Suspense>
            </div>
          </AnimatePresence>
        } 
      />
    </Routes>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <div className="relative min-h-screen selection:bg-black selection:text-white overflow-x-hidden flex flex-col">
          <Navigation />
          
          <main className="relative z-10 flex-grow">
            <AnimatedRoutes />
          </main>

          <Footer />
          <BackToTop />
        </div>
      </Router>
    </HelmetProvider>
  );
}
