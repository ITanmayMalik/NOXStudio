import { useState } from 'react';
import { Brief, Site } from './Shared';

const studies = [
  [
    'High country',
    'A ridge catches the last light above the tree line.',
    '#eee4ce',
    '#cab88f',
    '#736854',
    '#282924',
  ],
  [
    'Blue hour',
    'The far side of the valley fades into a blue evening sky.',
    '#e7eaea',
    '#8cabbc',
    '#436277',
    '#142f41',
  ],
  [
    'Winter sun',
    'Bare branches cut across the snow as the light moves west.',
    '#f6f4ee',
    '#cdccc7',
    '#868783',
    '#252627',
  ],
];

// Deterministic layers keep the same composition in static HTML and when hydrated.
function Landscape({ n }: { n: number }) {
  const [title, , sky, haze, rock, ground] = studies[n];
  function ridge(i: number) {
    let path = 'M0 630';
    for (let x = 0; x <= 1200; x += 4) {
      const y =
        244 +
        i * 57 +
        Math.sin(x / 159 + n * 5 + i) * 80 +
        Math.sin(x / 58 + i * 2) * 25 +
        Math.cos(x / 29 + n) * 12 +
        Math.cos(x / 8 + i) * 5 +
        Math.sin(x * 22 + n) * 4;
      path += 'L' + x + ' ' + Math.round(y);
    }
    return path + 'V630Z';
  }
  return (
    <svg viewBox="0 0 1200 630" role="img" aria-label={title + ' landscape illustration'}>
      <rect width="1200" height="630" fill={sky} />
      <circle cx={[850, 286, 642][n]} cy={164} r={98} fill={n === 0 ? '#c2592c' : rock} />
      {[haze, rock, ground, sky, ground].map((color, i) => (
        <path key={i} fill={color} d={ridge(i)} />
      ))}
      {Array.from({ length: 130 }, (_, i) => {
        const x = (i * 31) % 1200,
          h = 15 + Math.round(90 * (Math.sin(x * 0.012 + n) + 1) * 0.5 + Math.abs(Math.cos(i * 7)) * 52);
        return (
          <path
            key={i}
            transform={
              'translate(' +
              x +
              ' ' +
              (605 + Math.floor(Math.sin(x * 0.015) * 24)) +
              ') scale(' +
              h / 100 +
              ')'
            }
            d="M-20 1L-7 -31H-16L-5 -54H-12L0 -100L12 -54H6L16 -31H8L20 1Z"
            fill={ground}
          />
        );
      })}
      <path d="M0 580Q330 525 642 590T1200 583V630H0Z" fill={ground} />
    </svg>
  );
}

export default function Photo({ id }: { id: string }) {
  const [i, select] = useState(0);
  const current = studies[i];
  return (
    <Site
      id={id}
      kind="alpine"
      brand="Studio / NYC"
      city="New York City"
      links={[
        ['series', 'Selected work'],
        ['notes', 'Field notes'],
        ['plan', 'Enquire'],
      ]}
    >
      <div className="gallery-title">
        <h1>Mountain studies</h1>
        <p>
          Landscape photography
          <br />
          New York City
        </p>
      </div>
      <section id="series" className="gallery-view" aria-label="Landscape studies">
        <Landscape n={i} />
        <div className="gallery-bar">
          <button onClick={() => select((i + 2) % 3)}>Previous</button>
          <span aria-live="polite">
            0{i + 1} / {current[0]}
          </span>
          <button onClick={() => select((i + 1) % 3)}>Next</button>
        </div>
        <div className="proofs">
          {studies.map(([name], idx) => (
            <button key={name} aria-pressed={i === idx} onClick={() => select(idx)}>
              <Landscape n={idx} />
              {name}
            </button>
          ))}
        </div>
      </section>
      <section id="notes" className="journal band">
        <div>
          <h2>{current[0]}</h2>
          <p>Field notes / 0{i + 1}</p>
        </div>
        <div>
          <p>{current[1]}</p>
          <p>This gallery uses illustrated studies in place of the original client photographs.</p>
          <a className="under" href="#plan">
            Use this study as a reference
          </a>
        </div>
      </section>
      <Brief
        title="Discuss a shoot"
        intro="Choose a reference above and add a few details about the commission."
        choices={[current[0]]}
        fields={[
          ['Use', ['Editorial', 'Commercial', 'Personal']],
          ['Setting', 'text'],
          ['Preferred date', 'date'],
        ]}
      />
    </Site>
  );
}
