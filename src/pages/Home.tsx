import ClientReviews from '../components/ClientReviews';
import { projectWhenWhere } from '../components/ProjectFacts';
import { Headline } from '../components/Motion';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { PROJECTS } from '../constants';
import { Showcase } from '../components/Showcase';
import { ServiceIndex } from './Services';

export default function Home() {
  return (
    <>
      <SEO
        title="Web Design, Graphic Design & Apps in Edmonton | NOX Studio"
        description="We design brand kits and build websites, web apps, iOS and Android apps and custom software for small businesses and startups in Edmonton and Calgary."
      />
      <section className="wrap hero home-hero">
        <div className="hero-text">
          <p className="mono eyebrow">Alberta branding and web design</p>
          <Headline>{'Frame the idea.\nBuild it to last.'}</Headline>
          <p className="lead">
            We design brands and build websites, web apps and mobile apps for small businesses in Edmonton
            and Calgary.
          </p>
          <div className="actions">
            <Link viewTransition to="/portfolio" className="text-link">
              See the work
            </Link>
            <span>Taking new projects</span>
          </div>
        </div>
        <Showcase autoplay />
      </section>
      <section className="paper">
        <div className="wrap block selected">
          <div>
            <Headline level={2}>Client work</Headline>
            <Link viewTransition to="/portfolio" className="text-link">
              All case studies
            </Link>
          </div>
          <div>
            {['brand-identity', 'catering-service-edmonton', 'artisan-bakery'].map((id, i) => {
              const project = PROJECTS.find((p) => p.id === id)!;
              return (
                <Link viewTransition className="row" to={'/portfolio/' + id} key={id}>
                  <span className="mono">0{i + 1}</span>
                  <h3>{project.title}</h3>
                  <p className="mono">{projectWhenWhere(project)}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <ClientReviews />
      <ServiceIndex />
      <section className="paper">
        <div className="wrap outline">
          <Headline level={2}>From brief to launch</Headline>
          <div>
            <ol className="sequence">
              <li>Tell us what your team or customers need.</li>
              <li>We’ll work with your budget and confirm the scope and price with you.</li>
              <li>We’ll test the design where you’ll use it.</li>
              <li>After launch, we’ll send you the files.</li>
            </ol>
            <Link viewTransition to="/services#process" className="text-link">
              See how we work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
