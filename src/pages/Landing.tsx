import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PROJECTS } from '../constants';
import Print from './Print';
import { Missing } from '../components/Layout';

type Edition = {
  print: string;
  name: string;
  title: string;
  intro: string;
  link: string;
  heading: string;
  items: [string, string][];
};

const editions: Record<string, Edition> = {
  'cafe-upgrade': {
    print: 'coffee',
    name: 'Kelowna café',
    title: 'Coffee &|pastries',
    intro: 'What goes with your coffee? Take a look at the counter before you head over.',
    link: 'Browse the menu',
    heading: 'At the counter',
    items: [
      ['Coffee', 'A cup on its own, or a coffee with milk.'],
      ['Pastries', 'Pair a pastry with your morning coffee.'],
      ['To go', 'Choose a drink and a pastry to take with you.'],
    ],
  },
  'vancouver-ice-cream': {
    print: 'scoop',
    name: 'Vancouver ice cream',
    title: 'Pick your|scoop.',
    intro: 'The flavours change with the season. Pick a favourite for your next visit.',
    link: 'Choose a flavour',
    heading: 'Flavour list',
    items: [
      ['Lavender', 'A floral scoop for a warm afternoon.'],
      ['Maple walnut', 'Maple with pieces of walnut.'],
      ['Caramel', 'A scoop for the sweet tooth.'],
    ],
  },
  'photography-portfolio': {
    print: 'alpine',
    name: 'New York City / Photography',
    title: 'Mountain|studies',
    intro:
      'A landscape series about the line between sun and shade. Explore the set before planning a shoot.',
    link: 'Explore the series',
    heading: 'Field notes',
    items: [
      ['The ridge', 'The edge of the ridge cuts the sky into two uneven shapes.'],
      ['The valley', 'Look for the narrow strip of light between the slopes.'],
      ['A shoot brief', 'Choose the light you prefer and note where the finished images will appear.'],
    ],
  },
  'la-clothing-brand': {
    print: 'track',
    name: 'Los Angeles / Activewear',
    title: 'On the|track',
    intro: 'Start with the movement. See how the fabric follows a bend and how the cut sits at rest.',
    link: 'View the fit guide',
    heading: 'Fit guide',
    items: [
      ['In motion', 'Reach up and check where the hem lands.'],
      ['At rest', 'Let your arms hang loose. Check how the shoulder seam sits.'],
    ],
  },
  'catering-service-edmonton': {
    print: 'table',
    name: 'Edmonton catering',
    title: 'Lunch for|the office',
    intro: 'Planning a working lunch? Put together a brief with the details a caterer needs to quote.',
    link: 'Plan the menu',
    heading: 'Your event brief',
    items: [
      ['Menu', 'Choose a shared table or individual portions. Note any dietary restrictions.'],
      ['Guest count', 'Count everyone who will eat, including the speakers and organisers.'],
      ['Date and venue', 'Include the venue, lunch time and when the team can set up.'],
    ],
  },
  'website-redesign': {
    print: 'network',
    name: 'Calgary / Technology services',
    title: 'IT for the|workplace',
    intro:
      'Start with the problem your team needs to solve. Compare the services before booking a consultation.',
    link: 'Compare services',
    heading: 'What needs attention?',
    items: [
      ['Day-to-day IT', 'Managed IT covers the systems people use to get their work done.'],
      ['Moving to the cloud', 'Cloud services cover moving and managing your team’s applications.'],
      ['Data recovery', 'Disaster recovery planning covers what to restore after an interruption.'],
      ['Security', 'Start with the accounts and data your team needs to protect.'],
    ],
  },
  'artisan-bakery': {
    print: 'loaf',
    name: 'Plano / Bakery',
    title: 'Bread for|tomorrow',
    intro: 'Choose what to pick up before the morning rush.',
    link: 'See the bread list',
    heading: 'Bread list',
    items: [
      ['Sourdough', 'A loaf for toast or sandwiches.'],
      ['Seeded bread', 'A seeded crust for a little more crunch.'],
    ],
  },
  'clothingsite-toronto': {
    print: 'textile',
    name: 'Toronto / Clothing',
    title: 'The new|collection',
    intro: 'Look at how the fabric hangs. Then compare the fit with a piece you already own.',
    link: 'Compare cuts',
    heading: 'Find a cut',
    items: [
      ['Relaxed fit', 'Look for extra room in the body and a lower shoulder seam.'],
      ['Straight fit', 'Compare the width across the chest with the width at the hem.'],
    ],
  },
  'brand-identity': {
    print: 'hood',
    name: 'Florida / Apparel',
    title: 'The first|hoodie',
    intro:
      'One piece from the first collection. Look at the shape of the hood and the placement of the pocket.',
    link: 'See the details',
    heading: 'Garment notes',
    items: [
      ['Hood', 'Follow the seam from the shoulder to the neckline.'],
      ['Front pocket', 'The pocket sits above the ribbed hem and opens on both sides.'],
    ],
  },
  'plumbing-service': {
    print: 'pipe',
    name: 'Nashville plumbing',
    title: 'Plumbing|services',
    intro:
      'A dripping tap or a new fixture? Choose the job and see what information to have ready when you call.',
    link: 'Choose a service',
    heading: 'Before you call',
    items: [
      ['Repair', 'Note which fixture needs attention and when you first noticed the problem.'],
      ['Installation', 'Have the fixture model and the room details ready.'],
      ['Booking', 'Include your address and the times someone can let the plumber in.'],
    ],
  },
  'event-hosting': {
    print: 'arch',
    name: 'Dallas / Event planning',
    title: 'A company|gathering',
    intro: 'Plan the room around the people coming. Start with a guest list and a date.',
    link: 'Plan your booking',
    heading: 'Booking notes',
    items: [
      ['The occasion', 'What should guests be able to do together?'],
      ['The room', 'Note a preferred location, the guest count and any access requirements.'],
      ['The date', 'Choose a date and a backup before confirming the room.'],
    ],
  },
  'startup-marketing': {
    print: 'signal',
    name: 'Canada / Marketing',
    title: 'Plan your|launch',
    intro: 'Choose a starting point for your launch, from a brand position to a search campaign.',
    link: 'Explore the services',
    heading: 'Marketing services',
    items: [
      ['Brand strategy', 'Decide which audience you want to reach and what they should remember.'],
      ['Content marketing', 'Plan a page around a question your customers ask.'],
      ['Paid advertising', 'Choose a campaign goal before setting a budget.'],
      ['Search', 'Match a specific search with the page that answers it.'],
    ],
  },
};

function Guide({ page }: { page: Edition }) {
  const [selected, choose] = useState<string[]>([]);
  const menu = ['coffee', 'scoop', 'loaf'].includes(page.print);
  const checklist = ['table', 'arch', 'pipe'].includes(page.print);
  if (!menu && !checklist)
    return (
      <div>
        {page.items.map(([name, text], i) => (
          <details key={name}>
            <summary>
              <span>0{i + 1}</span>
              {name}
            </summary>
            <p>{text}</p>
          </details>
        ))}
      </div>
    );
  return (
    <div>
      {page.items.map(([name, text]) => (
        <label className="pick" key={name}>
          <input
            type="checkbox"
            checked={selected.includes(name)}
            onChange={(e) =>
              choose(e.target.checked ? [...selected, name] : selected.filter((n) => n !== name))
            }
          />
          <span>
            <strong>{name}</strong>
            {text}
          </span>
        </label>
      ))}
      <p className="selection" role="status">
        {menu
          ? selected.length
            ? 'Your picks · ' + selected.join(', ')
            : 'Select items to make a list for your visit.'
          : selected.length === page.items.length
            ? 'Your checklist is complete.'
            : page.items.length - selected.length + ' left to check'}
      </p>
      {selected.length > 0 && (
        <button className="reset" onClick={() => choose([])}>
          Clear selections
        </button>
      )}
    </div>
  );
}
export default function Landing() {
  const { id = '' } = useParams();
  const project = PROJECTS.find((p) => p.id === id && !p.site);
  const page = editions[id];
  if (!project || !page) return <Missing />;
  const [first, second] = page.title.split('|');
  return (
    <>
      <title>{project.title + ' | Interactive redesign | NOX Studio'}</title>
      <meta name="robots" content="noindex,follow" />
      <meta
        name="description"
        content={'An interactive redesign for the ' + project.title + ' case study.'}
      />
      <link rel="stylesheet" href="/landing.css" />
      <div className={'edition ' + page.print}>
        <nav aria-label="Project preview">
          <Link to={'/portfolio/' + id}>Back to case study</Link>
          <span>Client redesign</span>
        </nav>
        <div className="poster">
          <div className="print-copy">
            <h1>
              {first} <em>{second}</em>
            </h1>
            <p>{page.intro}</p>
            <a className="print-action" href="#explore">
              {page.link}
            </a>
          </div>
          <figure>
            <Print kind={page.print} />
            <figcaption>{page.name}</figcaption>
          </figure>
        </div>
        <section id="explore" tabIndex={-1}>
          <h2>{page.heading}</h2>
          <Guide page={page} />
        </section>
        <div className="print-end">
          <p>
            This is a redesign of client work. Names have been changed. The copy is illustrative. No
            bookings or orders are taken here.
          </p>
          <Link to={'/portfolio/' + id}>Read the case study</Link>
        </div>
      </div>
    </>
  );
}
