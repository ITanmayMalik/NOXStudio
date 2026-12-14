import { Mark } from './Marks';
import { useId, useState, type ReactNode, type FormEvent } from 'react';
import { Link } from 'react-router-dom';

type LinkPair = [string, string];
export function Site({
  id,
  kind,
  brand,
  city,
  links,
  children,
}: {
  id: string;
  kind: string;
  brand: string;
  city: string;
  links: LinkPair[];
  children: ReactNode;
}) {
  return (
    <>
      <title>{brand + ' | ' + city}</title>
      <meta name="robots" content="noindex,follow" />
      <meta
        name="description"
        content={brand + ' in ' + city + '. An interactive portfolio site by NOX Studio.'}
      />
      <link rel="stylesheet" href="/landing.css" />
      <div className={'client ' + kind} id="start">
        <nav aria-label={brand}>
          <a className="mast" href="#start">
            <Mark kind={kind} />
            {brand}
          </a>
          <div>
            {links.map(([href, name]) => (
              <a key={href} href={'#' + href}>
                {name}
              </a>
            ))}
          </div>
        </nav>
        {children}
        <div className="site-base">
          <a href="#start" className="mast">
            <Mark kind={kind} />
            {brand}
          </a>
          <span>{city}</span>
          <a href="#start">Back to top</a>
        </div>
        <div className="credit">
          <span>
            NOX Studio portfolio. Client names have been changed. Sample content only. No orders or
            enquiries are sent.
          </span>
          <Link to={'/portfolio/' + id}>View case study</Link>
        </div>
      </div>
    </>
  );
}

export function Save({ name, lines }: { name: string; lines: string[] }) {
  const [saved, setSaved] = useState(false);
  function download() {
    const file = new Blob([[name, ...lines].join('\n')], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(file);
    a.download = name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    setSaved(true);
  }
  return (
    <>
      <button type="button" className="action save" onClick={download}>
        Save as text
      </button>
      {saved && <span role="status">Download started.</span>}
    </>
  );
}

export function Counter({
  name,
  count,
  update,
}: {
  name: string;
  count: number;
  update: (count: number) => void;
}) {
  return (
    <div className="counter">
      <button
        type="button"
        aria-label={'Remove one ' + name}
        disabled={!count}
        onClick={() => update(count - 1)}
      >
        −
      </button>
      <span aria-live="polite">{count}</span>
      <button type="button" aria-label={'Add one ' + name} onClick={() => update(count + 1)}>
        +
      </button>
    </div>
  );
}

type Input = [string, string | string[]];
export function Brief({
  title,
  intro,
  fields,
  choices,
  children,
}: {
  title: string;
  intro: string;
  fields: Input[];
  choices?: string[];
  children?: ReactNode;
}) {
  const [draft, set] = useState<{ version: string; lines: string[] }>();
  const version = JSON.stringify(choices ?? []);
  const summary = draft && draft.version === version ? draft.lines : [];
  const key = useId();
  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = Array.from(data.entries()).map(([k, v]) => k + ' · ' + String(v).trim());
    set({ version, lines: lines.filter((line) => !line.endsWith(' · ')) });
    requestAnimationFrame(() => document.getElementById(key)?.focus());
  }
  return (
    <section className="brief band" id="plan">
      <div>
        <h2>{title}</h2>
        <p>{intro}</p>
        {children}
      </div>
      <form method="dialog" onSubmit={prepare} onChange={() => set(undefined)} autoComplete="off">
        {choices?.length ? <p className="chosen">{choices.join(' / ')}</p> : null}
        {fields.map(([label, options]) => (
          <label key={label}>
            {label}
            {Array.isArray(options) ? (
              <select name={label}>
                {options.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            ) : (
              <input
                name={label}
                type={options}
                required
                min={options === 'number' ? 1 : undefined}
                maxLength={120}
              />
            )}
          </label>
        ))}
        <label>
          Notes (optional)
          <textarea name="Notes" rows={3} maxLength={700} />
        </label>
        <p className="fine">Preview only. Your details stay on this page.</p>
        <button type="submit" className="action">
          Review details
        </button>
        {summary.length > 0 && (
          <div id={key} tabIndex={-1} className="receipt">
            <h3>Your draft</h3>
            {[...(choices || []), ...summary].map((line) => (
              <p key={line}>{line}</p>
            ))}
            <Save name={title} lines={[...(choices || []), ...summary]} />
          </div>
        )}
      </form>
    </section>
  );
}
