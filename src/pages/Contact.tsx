import { Headline } from '../components/Motion';
import { categories, issue, limits, type Field } from '../quote';
import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { services } from '../serviceCatalog';
import SEO from '../components/SEO';

export default function Contact() {
  const [query] = useSearchParams();
  const service = services.find((s) => s.id === query.get('service'));
  const [category, setCategory] = useState(services[0].name);
  useEffect(() => setCategory(service?.name ?? services[0].name), [service]);
  const [status, set] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [failure, setFailure] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const formData = new FormData(form);
    const issues: Record<string, string> = {};
    for (const field of Object.keys(limits) as Field[]) {
      const error = issue(field, String(formData.get(field)));
      if (error) issues[field] = error;
    }
    setErrors(issues);
    const first = Object.keys(issues)[0];
    if (first) {
      set('idle');
      (form.elements.namedItem(first) as HTMLElement).focus();
      return;
    }
    set('sending');
    setFailure('Your request didn’t go through.');
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(formData)),
      });
      if (response.status === 429) setFailure('Too many requests. Try again in 15 minutes.');
      if (!response.ok || !(await response.json()).success) throw Error();
      set('success');
    } catch {
      set('error');
    }
  }
  function field(name: Field) {
    return {
      id: name,
      name,
      required: true,
      maxLength: limits[name],
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const error = issue(name, e.currentTarget.value);
        setErrors((prev) => ({ ...prev, [name]: error }));
      },
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? name + '-error' : undefined,
    };
  }
  return (
    <>
      <SEO
        title="Request a Design or Development Quote"
        description="Request a quote for branding, a website, an iOS or Android app, a web app, custom software, design or hosting. I’ll reply within 72 hours."
      />
      <section className="wrap contact">
        <div>
          <Headline>Get a quote</Headline>
          <p className="lead">
            Tell me what you need and when. My prices are negotiable, so share your budget if you have
            one. I’ll reply within 72 hours.
          </p>
          <a href="mailto:info@noxstdio.com" className="email">
            info@noxstdio.com
          </a>
        </div>
        <div className="form-box">
          {status === 'success' ? (
            <div
              role="status"
              tabIndex={-1}
              ref={(node) => {
                node?.focus();
              }}
            >
              <h2>Quote request sent</h2>
              <p>I’ll reply within 72 hours.</p>
              <button className="btn" onClick={() => set('idle')}>
                Send another enquiry
              </button>
            </div>
          ) : (
            <form id="quote" method="post" action="/api/quote" onSubmit={submit} noValidate>
              <input
                type="text"
                name="website"
                hidden
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <label htmlFor="name">Full name</label>
              <input {...field('name')} autoComplete="name" />
              {errors.name && (
                <p aria-live="polite" id="name-error">
                  {errors.name}
                </p>
              )}
              <label htmlFor="email">Email</label>
              <input {...field('email')} type="email" autoComplete="email" />
              {errors.email && (
                <p aria-live="polite" id="email-error">
                  {errors.email}
                </p>
              )}
              <label htmlFor="category">Project type</label>
              <select
                name="category"
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((name) => (
                  <option key={name} value={name}>
                    {name === 'Mobile apps' ? 'Mobile apps (iOS & Android)' : name}
                  </option>
                ))}
              </select>
              <label htmlFor="message">Project details</label>
              <textarea {...field('message')} rows={4} />
              {errors.message && (
                <p aria-live="polite" id="message-error">
                  {errors.message}
                </p>
              )}
              {status === 'error' && (
                <p role="alert">
                  {failure} You can email <a href="mailto:info@noxstdio.com">info@noxstdio.com</a>.
                </p>
              )}
              <p className="notice">
                I’ll use your details to reply. Leave out passwords and payment details.{' '}
                <Link viewTransition to="/privacy">Privacy policy</Link>
              </p>
              <button type="submit" className="btn quote" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send request'}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
