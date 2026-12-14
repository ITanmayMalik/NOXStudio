import { useState } from 'react';
import { Mark } from './sites/Marks';
import { Garment } from './sites/Garment';
import { Landscape, studies } from './sites/Landscape';
import { Cone } from './sites/Cone';
import Print from './Print';

function Identity() {
  const palette = [
    ['Moss', '#626846'],
    ['Chalk', '#faf7de'],
    ['Coal', '#33342e'],
  ];
  return (
    <div className="fl-kit">
      <div className="fl-logo">
        <span>Primary mark</span>
        <Mark kind="hood" />
        <b>Collection / FL</b>
      </div>
      <div className="fl-font">
        <strong>Aa</strong>
        <div>
          Inter Tight
          <br />
          Black
        </div>
        <span>JetBrains Mono / SemiBold</span>
      </div>
      <div className="fl-colours">
        {palette.map(([name, hex]) => (
          <div key={name}>
            {name}
            <br />
            {hex}
          </div>
        ))}
      </div>
      <div className="fl-social">
        <span>Social posts / Collection launch</span>
        <div>
          <b>
            First
            <br />
            release.
          </b>
          <Mark kind="hood" />
          <span>Collection / FL</span>
        </div>
        <div>
          <Garment kind="hood" product="Pullover hoodie" colour="#626846" />
          <span>Pullover / Moss</span>
        </div>
        <div>
          <Mark kind="hood" />
          <b>
            Moss.
            <br />
            Chalk.
            <br />
            Coal.
          </b>
          <span>Choose your colour</span>
        </div>
      </div>
    </div>
  );
}
function Track() {
  return (
    <div className="track-kit">
      <div>
        <Mark kind="track" />
        <strong>
          RUN
          <br />
          THE
          <br />
          TURN.
        </strong>
        <span>ACTIVE / LA</span>
      </div>
      <Print kind="track" />
      <div>
        <span>Track collection</span>
        <Garment kind="track" product="Track singlet" colour="#cff941" />
        <b>Race day</b>
      </div>
    </div>
  );
}
function Layers() {
  const pieces = [
    ['Studio tee', 'Plum', '#63354e'],
    ['Everyday crew', 'Oat', '#f7e5cd'],
    ['Relaxed hoodie', 'Rose', '#e4a9ac'],
  ];
  const [piece, set] = useState(0);
  return (
    <div className="edit-kit">
      <div>
        <i>The Edit.</i>
        <p>Choose a layer</p>
        {pieces.map(([name], i) => (
          <button key={name} aria-pressed={piece === i} onClick={() => set(i)}>
            {name}
          </button>
        ))}
      </div>
      <Garment kind="textile" product={pieces[piece][0]} colour={pieces[piece][2]} />
      <div aria-live="polite">
        <b>{pieces[piece][0]}</b>
        <span>{pieces[piece][1]} / Toronto</span>
      </div>
    </div>
  );
}
function Coffee() {
  return (
    <div className="coffee-kit">
      <div>
        <Mark kind="coffee" />
        <i>
          Coffee &amp;
          <br />
          Bakehouse
        </i>
        <span>Kelowna · BC</span>
      </div>
      <Print kind="coffee" />
      <div>
        <span>Menu / Coffee</span>
        <b>At the counter</b>
        {['Espresso', 'Flat white', 'Iced latte'].map((item) => (
          <p key={item}>{item}</p>
        ))}
        <span>Here &nbsp; / &nbsp; To go</span>
      </div>
    </div>
  );
}
function Scoops() {
  const list = [
    ['Blackberry ripple', '#b79af8'],
    ['Maple walnut', '#f8c376'],
    ['Lavender', '#ff9fbb'],
  ];
  const [selected, set] = useState(0);
  return (
    <div className="scoop-kit">
      <Cone colour={list[selected][1]} />
      <div>
        <b>Pick a scoop</b>
        {list.map(([name], i) => (
          <button key={name} aria-pressed={i === selected} onClick={() => set(i)}>
            {name}
            <span>{i === selected ? 'Selected' : 'Choose'}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <span>My scoops</span>
        <strong>{list[selected][0]}</strong>
        <span>Single cone</span>
      </div>
    </div>
  );
}
function Bread() {
  const [count, set] = useState(1);
  return (
    <div className="loaf-kit">
      <div>
        <Mark kind="loaf" />
        <b>
          Hearth
          <br />
          &amp; Crust
        </b>
        <span>Plano, Texas</span>
      </div>
      <div>
        <span>Pickup list</span>
        <p>Country sourdough</p>
        <div className="slice-count">
          <button aria-label="Remove one loaf" disabled={!count} onClick={() => set(count - 1)}>
            −
          </button>
          <output>{count}</output>
          <button aria-label="Add one loaf" onClick={() => set(count + 1)}>
            +
          </button>
        </div>
        <span aria-live="polite">
          {count === 0 ? 'No loaves selected' : count === 1 ? 'One whole loaf' : count + ' whole loaves'}
        </span>
      </div>
      <Print kind="loaf" />
    </div>
  );
}
function Proofs() {
  const [pick, set] = useState(1);
  return (
    <div className="proof-kit">
      <div>
        <span>Studio / NYC</span>
        <b>Mountain studies</b>
        <i aria-live="polite">{studies[pick][0]}</i>
      </div>
      <Landscape n={pick} />
      <div>
        {studies.map(([name], i) => (
          <button key={name} aria-label={name} aria-pressed={pick === i} onClick={() => set(i)}>
            <Landscape n={i} />
          </button>
        ))}
      </div>
    </div>
  );
}
function Cater() {
  const menus = ['Shared boards', 'Working lunch', 'Coffee break'];
  const [pick, set] = useState(0);
  return (
    <div className="table-kit">
      <Print kind="table" />
      <div>
        <i>Table &amp; Board</i>
        <span>Select a lunch menu</span>
        {menus.map((name, i) => (
          <button key={name} aria-pressed={pick === i} onClick={() => set(i)}>
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <span>From the menu</span>
        <b>{['Herb flatbread', 'Chicken and greens', 'Butter pastries'][pick]}</b>
      </div>
    </div>
  );
}
function Technology() {
  const questions = [
    [
      'Where do I start with device issues?',
      'Managed IT',
      'List the affected devices and the software you use.',
    ],
    ['Can I plan for an outage?', 'Data recovery', 'Start with the files you need to restore first.'],
    [
      'How do I share files across offices?',
      'Cloud services',
      'List the applications and documents your teams share.',
    ],
  ];
  const [pick, set] = useState(0);
  return (
    <div className="it-kit">
      <div>
        <Mark kind="network" />
        IT / Calgary
      </div>
      <div>
        <span>Choose a question</span>
        {questions.map(([q], i) => (
          <button onClick={() => set(i)} aria-pressed={i === pick} key={q}>
            {q}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <span>Service finder</span>
        <strong>{questions[pick][1]}</strong>
        <p>{questions[pick][2]}</p>
      </div>
    </div>
  );
}
function Events() {
  return (
    <div className="arch-kit">
      <div>
        <Mark kind="arch" />
        <i>Event Journal</i>
      </div>
      <ol>
        <li>
          <span>Visitor</span>Open the event planner
        </li>
        <li>
          <span>Managed hosting</span>Serve the booking page
        </li>
        <li>
          <span>Website</span>Choose a programme and date
        </li>
      </ol>
    </div>
  );
}
function Plumbing() {
  return (
    <div className="pipe-kit">
      <div>
        <Print kind="pipe" />
        <strong>What needs fixing?</strong>
      </div>
      <div>
        <Mark kind="pipe" />
        Nashville Plumbing
      </div>
      <div>
        <span>Visit request / Repairs</span>
        <b>Before the visit</b>
        <ul>
          <li>Room or fixture</li>
          <li>What you noticed</li>
          <li>When it started</li>
        </ul>
      </div>
    </div>
  );
}
function Launch() {
  return (
    <div className="launch-kit">
      <div>
        <Mark kind="signal" />
        <b>Growth Studio</b>
      </div>
      <strong>
        From product
        <br /> to <i>market.</i>
      </strong>
      <Print kind="signal" />
      <div>
        <span>Audience</span>Who needs it?
      </div>
      <div>
        <span>Message</span>What does it do?
      </div>
      <div>
        <span>Action</span>What comes next?
      </div>
    </div>
  );
}
const displays: Record<string, [string, React.ComponentType]> = {
  'brand-identity': ['Identity system and launch posts', Identity],
  'la-clothing-brand': ['Campaign poster and singlet', Track],
  'clothingsite-toronto': ['Shopping app / Layer selector', Layers],
  'cafe-upgrade': ['Café mark and menu', Coffee],
  'vancouver-ice-cream': ['Ordering app / Flavour picker', Scoops],
  'artisan-bakery': ['Bakery identity and pickup list', Bread],
  'photography-portfolio': ['Gallery app / Illustrated studies', Proofs],
  'catering-service-edmonton': ['Catering menu planner', Cater],
  'website-redesign': ['IT service finder', Technology],
  'event-hosting': ['Booking page and hosting diagram', Events],
  'plumbing-service': ['Service call checklist', Plumbing],
  'startup-marketing': ['Launch identity and message guide', Launch],
};
export default function Exhibit({ id }: { id: string }) {
  const display = displays[id];
  if (!display) return null;
  const [title, Art] = display;
  return (
    <section className="exhibit">
      <link rel="stylesheet" href="/exhibits.css" />
      <h2 className="mono">{title}</h2>
      <Art />
    </section>
  );
}
