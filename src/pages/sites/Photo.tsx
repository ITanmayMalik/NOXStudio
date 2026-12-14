import { useState } from 'react';
import { Brief, Site } from './Shared';

import { studies, Landscape } from './Landscape';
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
      <div className="light-table">
        <div className="gallery-title">
          <h1>Mountain studies</h1>
          <p>
            Landscape photography
            <br />
            New York City
          </p>
        </div>
        <section id="series" className="gallery-view" aria-label="Landscape studies">
          <div className="exposure">
            <Landscape n={i} />
          </div>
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
      </div>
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
