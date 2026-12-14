import { useState } from 'react';
import { ArrowUpRight, ArrowRight, ArrowLeft, ArrowDownRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { StudioMark, WorkCard } from '../components/Layout';
import { PROJECTS } from '../constants';
import { ServiceIndex, Process } from './Services';

function Showcase() {
  const [index, setIndex] = useState(0);
  const slides = [
    { name: 'Studio identity', to: '/about', art: <StudioMark /> },
    ...['la-clothing-brand', 'cafe-upgrade'].map((id) => {
      const item = PROJECTS.find((project) => project.id === id)!;
      return {
        name: item.title,
        to: '/portfolio/' + id,
        art: <img src={'/work/' + id + '-1600.webp'} width="1600" height="900" alt={item.alt} />,
      };
    }),
  ];
  const slide = slides[index];
  return (
    <figure aria-label="Featured work" className="showcase">
      <Link to={slide.to} className="crop feature" aria-label={'View ' + slide.name}>
        {slide.art}
      </Link>
      <figcaption>
        <span className="mono" aria-live="polite" aria-atomic="true">
          Fig. 0{index + 1} <span className="slash">/</span> {slide.name}
        </span>
        <button
          aria-label="Previous feature"
          onClick={() => setIndex((index + slides.length - 1) % slides.length)}
        >
          <ArrowLeft size={20} />
        </button>
        <button aria-label="Next feature" onClick={() => setIndex((index + 1) % slides.length)}>
          <ArrowRight size={20} />
        </button>
      </figcaption>
    </figure>
  );
}
export default function Home() {
  return (
    <>
      <SEO
        title="Branding & Web Design in Alberta"
        description="NOX Studio designs brand identities and builds fast websites for small businesses and startups in Alberta and beyond. Based in Calgary and Edmonton."
      />
      <section className="wrap hero">
        <div className="hero-text">
          <p className="mono status">
            <i /> Taking new projects
          </p>
          <h1 className="pattern">
            Brands &amp;
            <br /> websites
            <br /> that work<span aria-hidden="true">.</span>
          </h1>
          <p className="lead">
            We design brand identities and build fast websites for small businesses and startups in
            Alberta.
          </p>
          <div className="actions">
            <Link to="/portfolio" className="btn">
              See the work <ArrowDownRight size={19} />
            </Link>
            <Link to="/services" className="text-link">
              Our services <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <Showcase />
      </section>
      <section className="paper">
        <div className="wrap block">
          <div className="section-head">
            <h2>Selected work</h2>
            <Link to="/portfolio" className="text-link">
              All work <ArrowRight size={17} />
            </Link>
          </div>
          <div className="selected">
            {['brand-identity', 'photography-portfolio', 'artisan-bakery'].map((id) => (
              <WorkCard key={id} item={PROJECTS.find((item) => item.id === id)!} />
            ))}
          </div>
        </div>
      </section>
      <ServiceIndex />
      <Process />
    </>
  );
}
