import { useState } from 'react';
import Print from '../Print';
import { Brief, Site } from './Shared';

const dishes = {
  'Shared boards': [
    'A board for the middle of the table.',
    'Herb flatbread',
    'Hummus with lemon',
    'Roasted vegetables',
  ],
  'Working lunch': [
    'Individual portions for a meeting that runs through lunch.',
    'Roast vegetable sandwich',
    'Chicken and greens',
    'Lemon slice',
  ],
  'Coffee break': [
    'A short break between sessions.',
    'Coffee and tea',
    'Butter pastries',
    'Seasonal fruit',
  ],
};
export function Catering({ id }: { id: string }) {
  const [menu, change] = useState<keyof typeof dishes>('Shared boards');
  const [items, select] = useState<string[]>([]);
  return (
    <Site
      id={id}
      kind="table"
      brand="Table & Board"
      city="Edmonton, AB"
      links={[
        ['menus', 'Menus'],
        ['service', 'Service'],
        ['plan', 'Plan a lunch'],
      ]}
    >
      <header className="table-cover">
        <div className="table-slip">
          <h1>
            Lunch for <em>the office.</em>
          </h1>
          <p>Edmonton catering for a working lunch, a board meeting or a quiet break in a busy day.</p>
        </div>
        <Print kind="table" />
        <div className="index-menu">
          <span className="folio">Choose a menu</span>
          {(Object.keys(dishes) as (keyof typeof dishes)[]).map((name) => (
            <a key={name} href="#menus" onClick={() => change(name)}>
              {name} ↗
            </a>
          ))}
        </div>
      </header>
      <section className="band boards" id="menus">
        <div>
          <h2>The menu</h2>
          <div className="choices">
            {(Object.keys(dishes) as (keyof typeof dishes)[]).map((v) => (
              <button key={v} aria-pressed={menu === v} onClick={() => change(v)}>
                {v}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h3>{menu}</h3>
          <p>{dishes[menu][0]}</p>
          {dishes[menu].slice(1).map((dish) => (
            <label className="tick" key={dish}>
              <input
                type="checkbox"
                checked={items.includes(dish)}
                onChange={(e) =>
                  select(e.target.checked ? [...items, dish] : items.filter((v) => v !== dish))
                }
              />
              {dish}
            </label>
          ))}
          <a href="#plan" className="under">
            Review selections ({items.length})
          </a>
        </div>
      </section>
      <section className="journal band" id="service">
        <h2>How to serve it</h2>
        <p>
          Choose shared boards if guests can gather around a table. For a tight agenda, plan an
          individual lunch at each seat. Include dietary requests with your guest count.
        </p>
      </section>
      <Brief
        title="Plan a lunch"
        intro="Add your event details to your menu. Save a copy for the person coordinating lunch."
        choices={items}
        fields={[
          ['Guest count', 'number'],
          ['Lunch date', 'date'],
          ['Serving time', 'time'],
          ['Service', ['Shared table', 'Individual portions', 'Both']],
        ]}
      />
    </Site>
  );
}

const formats = [
  [
    'Dinner',
    'A long table',
    'Begin with an arrival drink. Bring everyone together for dinner, with speeches between courses.',
    'Reception',
    'Dinner',
    'Speeches',
  ],
  [
    'Conference',
    'A day of talks',
    'Give guests space to move between talks and smaller working groups. Keep lunch close to the main room.',
    'Welcome',
    'Main session',
    'Breakouts',
    'Lunch',
  ],
  [
    'Reception',
    'An evening together',
    'Plan a space for arrivals, a place for conversation and a clear sightline for a short welcome.',
    'Arrivals',
    'Welcome',
    'Open reception',
  ],
];
export function Events({ id }: { id: string }) {
  const [index, choose] = useState(0);
  const format = formats[index];
  return (
    <Site
      id={id}
      kind="arch"
      brand="Event Journal"
      city="Dallas, TX"
      links={[
        ['formats', 'Gatherings'],
        ['agenda', 'Programme'],
        ['plan', 'Start planning'],
      ]}
    >
      <header className="event-cover">
        <Print kind="arch" />
        <div>
          <p className="folio">Dallas, Texas</p>
          <h1>
            People in
            <br />
            <em>the same room.</em>
          </h1>
          <p>Corporate event planning in Dallas.</p>
          <a className="under" href="#formats">
            Explore gatherings ↓
          </a>
        </div>
        <Print kind="arch" />
      </header>
      <section className="band" id="formats">
        <div>
          <h2>The occasion</h2>
          <div className="choices">
            {formats.map(([name], i) => (
              <button key={name} aria-pressed={i === index} onClick={() => choose(i)}>
                {name}
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite">
          <h3>{format[1]}</h3>
          <p>{format[2]}</p>
        </div>
      </section>
      <section className="journal band" id="agenda">
        <h2>Suggested programme</h2>
        <ol>
          {format.slice(3).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>
      <Brief
        title="Plan your event"
        intro="Take the programme with you. Add the date and expected attendance to make a brief for your team."
        choices={[format[0], ...format.slice(3)]}
        fields={[
          ['Preferred date', 'date'],
          ['Expected guests', 'number'],
          ['Venue', ['Looking for a space', 'Venue selected']],
        ]}
      />
    </Site>
  );
}
