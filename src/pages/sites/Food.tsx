import { Cone } from './Cone';
import { useState } from 'react';
import Print from '../Print';
import { Site, Save, Counter } from './Shared';

const menus = {
  scoop: {
    brand: 'West Coast Scoops',
    city: 'Vancouver, BC',
    link: 'Flavours',
    basket: 'My scoops',
    rows: [
      ['Fruit', 'Blackberry ripple', 'A swirl of tart berries in sweet cream.'],
      ['Classics', 'Maple walnut', 'Maple ice cream and walnut pieces.'],
      ['Seasonal', 'Lavender', 'Soft floral notes with honey.'],
      ['Classics', 'Salted caramel', 'Brown sugar with a pinch of salt.'],
      ['Fruit', 'Lemon sorbet', 'Bright citrus and lemon zest.'],
    ],
    note: 'Make it a double',
    message:
      'Try blackberry ripple with lavender. For something richer, put maple walnut on top of salted caramel.',
  },
  loaf: {
    brand: 'Hearth & Crust',
    city: 'Plano, Texas',
    link: 'Bread list',
    basket: 'Pickup list',
    rows: [
      ['Loaves', 'Country sourdough', 'A deep crust and an open crumb.'],
      ['Loaves', 'Seeded loaf', 'A rye loaf with sunflower and pumpkin seeds.'],
      ['Loaves', 'Olive loaf', 'A savoury loaf with green olives.'],
      ['Small bakes', 'Baguette', 'A long, narrow loaf for the table.'],
      ['Small bakes', 'Dinner rolls', 'Soft rolls to pull apart by hand.'],
    ],
    note: 'At the bread board',
    message:
      'Wait until your loaf has cooled before slicing it. Store it cut side down and freeze slices for toast.',
  },
};
type Kind = keyof typeof menus;

function FoodHero({ kind, choose }: { kind: Kind; choose: (v: string) => void }) {
  if (kind === 'scoop')
    return (
      <header className="scoop-cover">
        <h1>
          Good days come in <em>scoops.</em>
        </h1>
        <div className="flavour-pick">
          {[
            ['Fruit', 'Blackberry ripple', '#b79af8'],
            ['Classics', 'Maple walnut', '#f8c376'],
            ['Seasonal', 'Lavender', '#ff9fbb'],
          ].map(([cat, name, c]) => (
            <a
              key={cat}
              href="#menu"
              aria-label={name + ', browse ' + cat.toLowerCase() + ' flavours'}
              onClick={() => choose(cat)}
            >
              <Cone colour={c} />
              <strong>{name}</strong>
            </a>
          ))}
        </div>
        <div className="scoop-bar">
          <p>Vancouver ice cream, from maple walnut to blackberry ripple.</p>
          <a className="action" href="#menu" onClick={() => choose('All')}>
            Pick a flavour
          </a>
        </div>
      </header>
    );
  return (
    <header className="loaf-cover">
      <div className="bread-heading">
        <h1>Bread for the table.</h1>
        <span className="folio">Plano, Texas / Bakery</span>
      </div>
      <div>
        <Print kind="loaf" />
        <p>Choose a loaf before the morning rush. Add a few rolls for dinner.</p>
        <a href="#menu" className="action" onClick={() => choose('All')}>
          Build a pickup list
        </a>
      </div>
      <aside>
        <h2>From the oven</h2>
        {menus.loaf.rows.map(([cat, name]) => (
          <a key={name} href="#menu" onClick={() => choose(cat)}>
            {name}
            <span aria-hidden="true">↘</span>
          </a>
        ))}
      </aside>
    </header>
  );
}
export default function Food({ id, kind }: { id: string; kind: Kind }) {
  const data = menus[kind];
  const [filter, setFilter] = useState('All');
  const [counts, set] = useState<Record<string, number>>({});
  const [option, choose] = useState('');
  const total = Object.values(counts).reduce((sum, n) => sum + n, 0);
  const list = Object.entries(counts).filter(([, n]) => n > 0);
  const options = kind === 'scoop' ? ['Cup', 'Cone'] : ['Whole', 'Sliced'];
  const display = (name: string) => (
    <Counter name={name} count={counts[name] || 0} update={(n) => set({ ...counts, [name]: n })} />
  );
  return (
    <Site
      id={id}
      kind={kind}
      brand={data.brand}
      city={data.city}
      links={[
        ['menu', data.link],
        ['notes', kind === 'loaf' ? 'Bread care' : 'Pairings'],
        ['basket', data.basket + ' (' + total + ')'],
      ]}
    >
      <FoodHero kind={kind} choose={setFilter} />
      <section className="menu-board band" id="menu">
        <div>
          <h2>{kind === 'scoop' ? 'In the freezer' : 'The bread list'}</h2>
          <div className="choices">
            {['All', ...new Set(data.rows.map(([cat]) => cat))].map((cat) => (
              <button key={cat} aria-pressed={cat === filter} onClick={() => setFilter(cat)}>
                {cat}
              </button>
            ))}
          </div>
        </div>
        <div>
          {data.rows
            .filter(([cat]) => filter === 'All' || filter === cat)
            .map(([, name, desc]) => (
              <div className="food-row" key={name}>
                <div>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                </div>
                {display(name)}
              </div>
            ))}
          <a className="under" href="#basket">
            Review my list ({total})
          </a>
        </div>
      </section>
      <section id="notes" className="band journal">
        <h2>{data.note}</h2>
        <p>{data.message}</p>
      </section>
      <section id="basket" className="band">
        <div>
          <h2>{data.basket}</h2>
          <p>Make a list to bring with you. This preview doesn’t place an order.</p>
        </div>
        <div>
          {total ? (
            <>
              {list.map(([name]) => (
                <div key={name} className="food-row">
                  <h3>{name}</h3>
                  {display(name)}
                </div>
              ))}
              <div className="choices">
                {options.map((v) => (
                  <button key={v} aria-pressed={(option || options[0]) === v} onClick={() => choose(v)}>
                    {v}
                  </button>
                ))}
              </div>
              <Save
                name={data.brand}
                lines={[option || options[0], ...list.map(([name, n]) => n + ' × ' + name)]}
              />
            </>
          ) : (
            <p>Nothing selected yet.</p>
          )}
          <a href="#menu" className="under">
            {total ? 'Add something else' : 'Browse ' + data.link.toLowerCase()}
          </a>
        </div>
      </section>
    </Site>
  );
}
