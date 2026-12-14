import { useState } from 'react';
import { Brief, Site } from './Shared';
import Print from '../Print';

const tech = [
  [
    'Managed IT',
    'Workplace support',
    'Help with devices, user accounts and the software your team uses daily.',
    'Which devices or tools are slowing the team down?',
  ],
  [
    'Cloud services',
    'Working across locations',
    'Plan how to share documents and applications across offices.',
    'Which applications need to move with you?',
  ],
  [
    'Data recovery',
    'Planning for an interruption',
    'Identify the files and services your team would need to restore first.',
    'Which work would have to resume first?',
  ],
  [
    'Security',
    'Account access',
    'Review who needs access to each system as people join or leave the team.',
    'Which teams need different access?',
  ],
];
export function Technology({ id }: { id: string }) {
  const [i, pick] = useState(0);
  const [question, ask] = useState(false);
  return (
    <Site
      id={id}
      kind="network"
      city="Calgary, AB"
      brand="IT / Calgary"
      links={[
        ['services', 'Services'],
        ['help', 'Service finder'],
        ['plan', 'Consultation'],
      ]}
    >
      <header className="it-cover">
        <div>
          <h1>
            IT support for
            <br />
            Calgary teams.
          </h1>
          <p>Manage the devices on your desks and the services your staff use away from the office.</p>
        </div>
        <div className="switchboard">
          <Print kind="network" />
          <div>
            <h2>Find a service</h2>
            {tech.map(([, need], idx) => (
              <a
                key={need}
                href="#help"
                onClick={() => {
                  pick(idx);
                  ask(false);
                }}
              >
                {need}
                <span aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </div>
      </header>
      <section id="services" className="service-directory">
        <h2>Technology services</h2>
        {tech.map(([name, , description], idx) => (
          <a
            href="#help"
            key={name}
            onClick={() => {
              pick(idx);
              ask(false);
            }}
          >
            <strong>{name}</strong>
            <span>{description}</span>
            <u>Explore</u>
          </a>
        ))}
      </section>
      <section className="band journal" id="help">
        <div>
          <h2>What do you need?</h2>
          <div className="choices">
            {tech.map(([, need], idx) => (
              <button
                key={need}
                aria-pressed={i === idx}
                onClick={() => {
                  pick(idx);
                  ask(false);
                }}
              >
                {need}
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite">
          <h3>{tech[i][0]}</h3>
          <p>{tech[i][2]}</p>
          <button className="under" onClick={() => ask(!question)} aria-expanded={question}>
            What should I prepare?
          </button>
          {question && (
            <p>
              Bring a short list of the tools involved. Leave out account passwords and private data.
            </p>
          )}
        </div>
      </section>
      <Brief
        title="Consultation brief"
        intro={tech[i][3]}
        choices={[tech[i][0]]}
        fields={[
          ['Team setup', ['One office', 'Multiple locations', 'Remote or hybrid']],
          ['Preferred date', 'date'],
        ]}
      />
    </Site>
  );
}
const campaigns = [
  [
    'Brand strategy',
    'Define the audience',
    'Who should recognise the product, and what should they remember after a first visit?',
    'Write a one-sentence product description for that customer.',
  ],
  [
    'Content',
    'Answer a question',
    'Which question do potential customers ask you most often?',
    'Write the answer first. Follow it with a specific way to try the product.',
  ],
  [
    'Paid advertising',
    'Test a message',
    'What should a visitor do after clicking the ad?',
    'Match the ad headline to the destination page and choose one action to measure.',
  ],
  [
    'Search',
    'Help people find you',
    'Which words would a customer type to describe the problem?',
    'Use those words when naming the page and explain how the product works.',
  ],
];
export function Marketing({ id }: { id: string }) {
  const [i, pick] = useState(0);
  const step = campaigns[i];
  return (
    <Site
      id={id}
      kind="signal"
      city="Canada / Remote"
      brand="Growth Studio"
      links={[
        ['practice', 'Services'],
        ['field', 'Launch notes'],
        ['plan', 'Build a brief'],
      ]}
    >
      <header className="launch-cover">
        <div>
          <h1>
            From product
            <br /> to <em>market.</em>
          </h1>
          <Print kind="signal" />
        </div>
        <div>
          <p>Marketing for teams launching a product in Canada. Choose where to begin.</p>
          <a className="action" href="#practice">
            Plan a launch ↓
          </a>
        </div>
      </header>
      <section id="practice" className="band">
        <div>
          <h2>Where are you in the launch?</h2>
        </div>
        <div>
          {campaigns.map(([name, need], idx) => (
            <button className="campaign" key={name} aria-pressed={i === idx} onClick={() => pick(idx)}>
              <span>{name}</span>
              <strong>{need}</strong>
            </button>
          ))}
          <a className="under" href="#field">
            Read the {step[0].toLowerCase()} notes
          </a>
        </div>
      </section>
      <section className="band journal" id="field">
        <h2>{step[1]}</h2>
        <div aria-live="polite">
          <h3>{step[2]}</h3>
          <p>{step[3]}</p>
        </div>
      </section>
      <Brief
        title="Your launch brief"
        choices={[step[0], step[3]]}
        intro="Write down the audience and the action you want them to take. Save the brief to share with your team."
        fields={[
          ['Product', 'text'],
          ['Audience', 'text'],
          ['Goal', ['Trial', 'Enquiry', 'Purchase', 'Sign-up']],
        ]}
      />
    </Site>
  );
}
