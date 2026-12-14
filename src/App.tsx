import { PageEffects } from './components/Motion';
import { useEffect, useRef, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import { Missing } from './components/Layout';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import About from './pages/About';
import Contact from './pages/Contact';
import Services from './pages/Services';
const Terms = lazy(() => import('./pages/Terms'));
const Privacy = lazy(() => import('./pages/Privacy'));
const AcceptableUse = lazy(() => import('./pages/AcceptableUse'));
const CookieNotice = lazy(() => import('./pages/CookieNotice'));

const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Landing = lazy(() => import('./pages/Landing'));
const deferred = { Terms, Privacy, AcceptableUse, CookieNotice, Landing, ProjectDetail };
export default function App({
  deferredPages = deferred,
}: { deferredPages?: Record<keyof typeof deferred, React.ComponentType> } = {}) {
  const { Terms, Privacy, AcceptableUse, CookieNotice, Landing, ProjectDetail } = deferredPages;
  const { pathname, hash } = useLocation();
  const previous = useRef(pathname);
  const preview = /^\/portfolio\/[^/]+\/preview\/?$/.test(pathname);
  useEffect(() => {
    const target = document.getElementById(hash.slice(1));
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    } else if (previous.current !== pathname) {
      window.scrollTo(0, 0);
      document.getElementById('main')?.focus({ preventScroll: true });
    }
    previous.current = pathname;
  }, [pathname, hash]);
  return (
    <>
      {!preview && <Navigation />}
      <main id="main" tabIndex={-1}>
        <Suspense
          fallback={
            <p className="wrap block" role="status">
              Loading page…
            </p>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/portfolio/:id/preview" element={<Landing />} />
            <Route path="/portfolio/:id" element={<ProjectDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services" element={<Services />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/acceptable-use" element={<AcceptableUse />} />
            <Route path="/cookie-notice" element={<CookieNotice />} />
            <Route path="*" element={<Missing />} />
          </Routes>
          {!preview && <PageEffects />}
        </Suspense>
      </main>
      {!preview && <Footer />}
    </>
  );
}
