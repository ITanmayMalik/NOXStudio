import { useState } from 'react';
import { Garment } from './Garment';
import { Mark } from './Marks';
import Print from '../Print';
import { Site, Save, Counter } from './Shared';

const shops = {
  hood: {
    brand: 'Collection / FL',
    headline: 'First release.',
    city: 'Florida',
    name: 'The first hoodie',
    action: 'Choose your hoodie',
    products: ['Pullover hoodie', 'Box tee', 'Crewneck'],
    text: 'A roomy hood, dropped shoulders and a single front pocket. Choose a colour for the first release.',
    tones: [
      ['Moss', '#626846'],
      ['Chalk', '#faf7de'],
      ['Coal', '#33342e'],
    ],
  },
  textile: {
    brand: 'The Edit.',
    city: 'Toronto, ON',
    name: 'The everyday edit',
    action: 'Shop the edit',
    products: ['Studio tee', 'Everyday crew', 'Relaxed hoodie'],
    headline: (
      <>
        The soft
        <br />
        <em>collection.</em>
      </>
    ),
    text: 'A loose tee under a roomy crew. Build the layers you want to wear around Toronto.',
    tones: [
      ['Plum', '#63354e'],
      ['Rose', '#e4a9ac'],
      ['Oat', '#f7e5cd'],
    ],
  },
  track: {
    brand: 'Active / LA',
    city: 'Los Angeles, CA',
    name: 'Track collection',
    action: 'View the collection',
    products: ['Track singlet', 'Warm-up tee', 'Training shorts'],
    headline: (
      <>
        Run the
        <br />
        <em>turn.</em>
      </>
    ),
    text: 'From the first warm-up lap to the final bend. Put together your kit for the track.',
    tones: [
      ['Lime', '#cff941'],
      ['Off black', '#242820'],
      ['Ice', '#e5efe7'],
    ],
  },
};
type Style = keyof typeof shops;

export default function Apparel({ id, kind }: { id: string; kind: Style }) {
  const s = shops[kind];
  const [product, pick] = useState(s.products[0]);
  const [tone, colour] = useState(s.tones[0]);
  const [size, fit] = useState('');
  const [cart, set] = useState<Record<string, number>>({});
  const rows = Object.entries(cart).filter(([, n]) => n > 0);
  const [last, added] = useState('');
  const count = rows.reduce((n, [, qty]) => n + qty, 0);
  const garment = <Garment kind={kind} product={product} colour={tone[1]} />;
  return (
    <Site
      id={id}
      kind={kind}
      brand={s.brand}
      city={s.city}
      links={[
        ['shop', 'Collection'],
        ['fit', 'Fit guide'],
        ['bag', 'Bag (' + count + ')'],
      ]}
    >
      {kind === 'hood' ? (
        <header className="drop">
          <div className="drop-title">
            <h1>{s.headline}</h1>
            <span className="folio">
              Collection / FL
              <br />
              Pullover hoodie
            </span>
          </div>
          <div className="drop-product">
            <Mark kind="hood" />
            <Garment product={s.products[0]} colour={tone[1]} kind={kind} />
          </div>
          <div className="drop-pick">
            <p>{s.text}</p>
            <div className="dyes" role="group" aria-label="Preview hoodie colour">
              {s.tones.map((t) => (
                <button
                  key={t[0]}
                  onClick={() => {
                    colour(t);
                    added('');
                  }}
                  aria-pressed={tone === t}
                >
                  <svg viewBox="0 0 70 38" aria-hidden="true">
                    <rect width="70" height="38" fill={t[1]} />
                  </svg>
                  {t[0]}
                </button>
              ))}
            </div>
            <a href="#shop" className="action">
              {s.action} ↘
            </a>
          </div>
        </header>
      ) : kind === 'track' ? (
        <header className="race">
          <Print kind="track" />
          <h1>{s.headline}</h1>
          <div>
            <p>{s.text}</p>
            <a className="action" href="#shop">
              {s.action} →
            </a>
          </div>
        </header>
      ) : (
        <header className="lookbook">
          <figure>
            <Print kind="textile" />
            <Garment product="Everyday crew" colour="#f7e5cd" kind={kind} />
            <figcaption>Everyday crew · Oat</figcaption>
          </figure>
          <div>
            <h1>{s.headline}</h1>
            <p>{s.text}</p>
            <a className="under" href="#shop">
              {s.action} ↘
            </a>
          </div>
          <figure>
            <Garment product="Studio tee" colour="#63354e" kind={kind} />
            <figcaption>Studio tee · Plum</figcaption>
          </figure>
        </header>
      )}
      <section className="catalog band" id="shop">
        <div className="flatlay">{garment}</div>
        <div>
          <h2>{s.name}</h2>
          <div className="choices">
            {s.products.map((name) => (
              <button
                key={name}
                aria-pressed={product === name}
                onClick={() => {
                  pick(name);
                  added('');
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <h3>Colour</h3>
          <div className="choices">
            {s.tones.map((t) => (
              <button
                key={t[0]}
                aria-pressed={tone[0] === t[0]}
                onClick={() => {
                  colour(t);
                  added('');
                }}
              >
                {t[0]}
              </button>
            ))}
          </div>
          <h3>Size</h3>
          <div className="choices">
            {['XS', 'S', 'M', 'L', 'XL'].map((v) => (
              <button
                key={v}
                aria-pressed={size === v}
                onClick={() => {
                  fit(v);
                  added('');
                }}
              >
                {v}
              </button>
            ))}
          </div>
          <button
            className="action"
            disabled={!size}
            onClick={() => {
              const k = [product, tone[0], size].join(' / ');
              set({ ...cart, [k]: (cart[k] || 0) + 1 });
              added(k);
            }}
          >
            {size ? 'Add to bag' : 'Choose a size'}
          </button>
          <div role="status">
            {last && (
              <p>
                Added {last}.{' '}
                <a className="under" href="#bag">
                  View bag
                </a>
              </p>
            )}
          </div>
        </div>
      </section>
      <section className="band journal" id="fit">
        <h2>Fit guide</h2>
        <div>
          {kind === 'track' ? (
            <>
              <h3>In motion</h3>
              <p>
                Raise your arms and check the hem. Try a long stride to see how much room you need
                through the leg.
              </p>
            </>
          ) : kind === 'hood' ? (
            <>
              <h3>Room for layers</h3>
              <p>
                Lay your favourite hoodie flat. Compare the distance between the underarms and the length
                from the shoulder to the hem.
              </p>
            </>
          ) : (
            <>
              <h3>Straight or relaxed?</h3>
              <p>
                Start with a tee you own. A straight cut keeps a similar width from chest to hem. A
                relaxed cut gives you room through the body.
              </p>
            </>
          )}
        </div>
      </section>
      <section className="band" id="bag">
        <div>
          <h2>Bag ({count})</h2>
          <p>This collection is a preview. Save your selection without placing an order.</p>
        </div>
        <div>
          {rows.length ? (
            <>
              {rows.map(([name, n]) => (
                <div className="food-row" key={name}>
                  <b>{name}</b>
                  <Counter
                    name={name}
                    count={n}
                    update={(v) => {
                      set({ ...cart, [name]: v });
                      added('');
                    }}
                  />
                </div>
              ))}
              <Save name={s.brand + ' bag'} lines={rows.map(([name, n]) => n + ' × ' + name)} />
            </>
          ) : (
            <p>Your bag is empty.</p>
          )}
          <a className="under" href="#shop">
            Back to collection
          </a>
        </div>
      </section>
    </Site>
  );
}
