import { useState } from 'react';
import Print from '../Print';
import { Site, Save, Counter } from './Shared';

const menus = {
  coffee: {
    brand: 'Coffee & Bakehouse',
    city: 'Kelowna, BC',
    link: 'Menu',
    basket: 'My order',
    rows: [
      ['Coffee', 'Espresso', 'A short, concentrated cup.'],
      ['Coffee', 'Flat white', 'Espresso with steamed milk.'],
      ['Coffee', 'Iced latte', 'Cold milk and espresso over ice.'],
      ['Bakery', 'Butter croissant', 'Layers of pastry with a crisp crust.'],
      ['Bakery', 'Morning bun', 'Cinnamon sugar and orange zest.'],
      ['Bakery', 'Almond slice', 'Ground almonds with a shortbread base.'],
    ],
    note: 'In the café',
    message:
      'A short coffee at the counter or a long breakfast at the table? Start with the drinks, then choose something from the bakery.',
  },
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

function Cone({ colour }: { colour: string }) {
  return (
    <svg viewBox="0 0 260 385" aria-hidden="true">
      <path d="M34 164h192L130 372Z" fill="#edae4c" stroke="currentColor" strokeWidth="7" />
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i} stroke="currentColor" strokeWidth="4">
          <path
            d={'M' + (54 + i * 11) + ' ' + (201 + i * 24) + ' l' + (90 - i * 13) + ' -' + (34 - i * 4)}
          />
          <path
            d={'M' + (205 - i * 11) + ' ' + (201 + i * 24) + ' l-' + (90 - i * 13) + ' -' + (34 - i * 4)}
          />
        </g>
      ))}
      <path
        d="M27 129C18 -12 231 -35 235 126C262 157 245 198 217 187Q189 182 188 237Q163 265 158 222Q163 166 126 185Q94 201 85 180Q53 204 28 181Q1 165 27 129Z"
        fill={colour}
        stroke="currentColor"
        strokeWidth="7"
      />
      <path d="M56 109Q59 56 119 44" fill="none" stroke="#fff7dd" strokeWidth="11" />
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          d={'M' + (72 + ((i * 37) % 123)) + ' ' + (65 + ((i * 49) % 89)) + 'l12 ' + (i % 2 ? 10 : -10)}
          stroke="currentColor"
          strokeWidth="5"
        />
      ))}
    </svg>
  );
}

function FoodHero({ kind }: { kind: Kind }) {
  if (kind === 'coffee')
    return (
      <div className="cafe-cover">
        <div>
          <h1>
            Meet me
            <br />
            for <em>coffee.</em>
          </h1>
          <p>
            Espresso and fresh pastry in Kelowna. Pick something for the walk or stay for another cup.
          </p>
          <a className="action" href="#menu">
            See the café menu
          </a>
        </div>
        <figure>
          <Print kind="coffee" />
          <figcaption>Kelowna · British Columbia</figcaption>
        </figure>
      </div>
    );
  if (kind === 'scoop')
    return (
      <div className="scoop-cover">
        <h1>
          Good days
          <br />
          come in <em>scoops.</em>
        </h1>
        <div className="cones">
          {['#ffadc6', '#9c85ef', '#b7df90'].map((c) => (
            <Cone key={c} colour={c} />
          ))}
        </div>
        <div>
          <p>Vancouver ice cream, from maple walnut to blackberry ripple.</p>
          <a className="action" href="#menu">
            Pick a flavour
          </a>
        </div>
      </div>
    );
  return (
    <div className="loaf-cover">
      <figure>
        <Print kind="loaf" />
      </figure>
      <div>
        <span className="folio">Plano, Texas &nbsp; / &nbsp; Bakery</span>
        <h1>
          Bread for
          <br />
          the table.
        </h1>
        <p>Choose a loaf before the morning rush. Add a few rolls for dinner.</p>
        <a href="#menu" className="action">
          Build a pickup list
        </a>
      </div>
    </div>
  );
}

export default function Food({ id, kind }: { id: string; kind: Kind }) {
  const data = menus[kind];
  const [filter, setFilter] = useState('All');
  const [counts, set] = useState<Record<string, number>>({});
  const [option, choose] = useState('');
  const total = Object.values(counts).reduce((sum, n) => sum + n, 0);
  const list = Object.entries(counts).filter(([, n]) => n > 0);
  const options =
    kind === 'coffee' ? ['Here', 'To go'] : kind === 'scoop' ? ['Cup', 'Cone'] : ['Whole', 'Sliced'];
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
        ['notes', kind === 'loaf' ? 'Bread care' : kind === 'scoop' ? 'Pairings' : 'Café'],
        ['basket', data.basket + ' (' + total + ')'],
      ]}
    >
      <FoodHero kind={kind} />
      <section className="menu-board band" id="menu">
        <div>
          <h2>
            {kind === 'coffee'
              ? 'At the counter'
              : kind === 'scoop'
                ? 'In the freezer'
                : 'The bread list'}
          </h2>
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
