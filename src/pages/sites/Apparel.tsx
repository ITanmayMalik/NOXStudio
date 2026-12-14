import { useState } from 'react';
import Print from '../Print';
import { Site, Save, Counter } from './Shared';

const shops = {
  hood: {
    brand: 'Collection / FL',
    city: 'Florida',
    name: 'The first hoodie',
    action: 'Choose your hoodie',
    products: ['Pullover hoodie', 'Box tee', 'Crewneck'],
    headline: (
      <>
        First
        <br />
        release.
      </>
    ),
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

function Garment({ product, colour }: { product: string; colour: string }) {
  const hoodie = product.includes('hood'),
    tank = product.includes('singlet'),
    shorts = product.includes('shorts'),
    tee = product.toLowerCase().includes('tee');
  const shape = shorts
    ? 'M87 124H410L455 449L281 475L248 326L220 475L40 449Z'
    : tank
      ? 'M152 60L202 44Q251 174 300 44L349 60Q336 206 411 214L391 523Q247 550 111 523L91 214Q165 198 152 60Z'
      : tee
        ? 'M172 57L82 87L10 240L103 282L130 234L118 525H382L370 234L397 282L490 240L418 87L328 57Q250 118 172 57Z'
        : 'M156 102L88 125Q28 194 7 449L74 488L124 323L107 524H393L376 323L427 488L493 449Q473 194 413 125L344 102Q250 176 156 102Z';
  return (
    <svg role="img" aria-label={product + ' illustration'} viewBox="0 0 500 570">
      <g fill={colour} stroke="#161616" strokeWidth="3">
        {hoodie && <path d="M137 124Q126 14 250 14Q374 14 363 124L254 198Z" />}
        <path d={shape} />
        <g fill="none" strokeWidth="2" opacity=".52">
          {shorts ? (
            <>
              <path d="M83 155H415M48 425L212 445M292 447L447 425M245 141L263 272M239 141L224 251" />
              {Array.from({ length: 25 }, (_, i) => (
                <path key={i} d={'M' + (94 + i * 13) + ' 126v26'} />
              ))}
            </>
          ) : tank ? (
            <path d="M144 119Q195 240 110 220M355 119Q304 240 389 220M108 502Q246 530 393 502M188 51Q250 211 314 51" />
          ) : (
            <>
              <path
                d={
                  tee
                    ? 'M161 63Q250 158 339 63M81 90L130 230M422 90L369 230M17 225L107 265M483 225L393 265'
                    : 'M87 125Q154 165 124 323M414 125Q346 165 376 323M18 400L83 449M483 400L417 449M143 112Q250 230 357 112'
                }
              />
              <path d="M116 498H385M141 219L166 247M360 219L337 247M127 398L166 423M372 398L332 423" />
            </>
          )}
        </g>
        {hoodie && (
          <>
            <path d="M176 110Q188 37 250 37Q312 37 324 110L251 164Z" fill="#1a1c18" />
            <path d="M220 139V234M277 139V251M147 457L185 350H315L353 457Z" fill="none" />
            <path d="M153 446L185 362H315L347 446" strokeDasharray="4 3" fill="none" />
          </>
        )}
      </g>
      <g fill={['#33342e', '#242820', '#63354e', '#626846'].includes(colour) ? '#fffbe8' : '#23201c'}>
        <path
          transform={shorts ? 'translate(10 165)' : 'translate(0 0)'}
          d="M288 222l21-24h8l-21 24zm12 0 21-24h8l-21 24zm12 0 21-24h8l-21 24Z"
        />
      </g>
    </svg>
  );
}

export default function Apparel({ id, kind }: { id: string; kind: Style }) {
  const s = shops[kind];
  const [product, pick] = useState(s.products[0]);
  const [tone, colour] = useState(s.tones[0]);
  const [size, fit] = useState('');
  const [cart, set] = useState<Record<string, number>>({});
  const rows = Object.entries(cart).filter(([, n]) => n > 0);
  const [last, added] = useState('');
  const count = rows.reduce((n, [, qty]) => n + qty, 0);
  const garment = <Garment product={product} colour={tone[1]} />;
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
      <div className="wear-cover">
        {kind === 'track' ? (
          <Print kind="track" />
        ) : kind === 'textile' ? (
          <div className="textile-still">
            <Print kind="textile" />
            <Garment product="Everyday crew" colour="#f7e5cd" />
          </div>
        ) : (
          <div className="hood-still">
            <div className="rack">
              {[...s.tones.filter((t) => t !== tone), tone].map(([name, c]) => (
                <Garment key={name} product={s.products[0]} colour={c} />
              ))}
            </div>
            <span className="folio">
              {s.products[0]} / {s.tones.map((t) => t[0]).join(' · ')}
            </span>
          </div>
        )}
        <div className="wear-type">
          <h1>{s.headline}</h1>
          <p>{s.text}</p>
          <a className="action" href="#shop">
            {s.action}
          </a>
        </div>
      </div>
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
