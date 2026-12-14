import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { services } from './Services';
import SEO from '../components/SEO';

export default function Contact() {
  const [query] = useSearchParams();
  const service = services.find((s) => s.id === query.get('service'));
  const [category, setCategory] = useState(services[0].name);
  useEffect(() => setCategory(service?.name ?? services[0].name), [service]);
  const [status, set] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const formData = new FormData(form);
    const issues: Record<string, string> = {};
    if (String(formData.get('name')).trim().length < 2) issues.name = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(formData.get('email'))))
      issues.email = 'That email does not look right. Check it and try again.';
    if (String(formData.get('message')).trim().length < 10)
      issues.message = 'Tell us a little more in at least 10 characters.';
    setErrors(issues);
    const first = Object.keys(issues)[0];
    if (first) {
      set('idle');
      (form.elements.namedItem(first) as HTMLElement).focus();
      return;
    }
    set('sending');
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(formData)),
      });
      if (!response.ok || !(await response.json()).success) throw Error();
      set('success');
    } catch {
      set('error');
    }
  }
  function field(name: string) {
    return {
      id: name,
      name,
      required: true,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? name + '-error' : undefined,
    };
  }
  return (
    <>
      <SEO
        title="Contact & Project Quotes"
        description="Tell NOX Studio about your branding, website, graphic design or hosting project. Get a quote or email info@noxstdio.com. We reply within 72 hours."
      />
      <section className="wrap contact">
        <div>
          <p className="mono">Contact / Alberta, Canada</p>
          <h1 className="pattern">
            Get a <span className="crop">quote</span>
          </h1>
          <p className="lead">
            Tell us what you’re building. We’ll reply within 72 hours to talk through the scope, timing
            and budget.
          </p>
          <a href="mailto:info@noxstdio.com" className="email">
            info@noxstdio.com <ArrowUpRight size={20} />
          </a>
        </div>
        <div className="form-box">
          {status === 'success' ? (
            <div role="status">
              <h2>Got it.</h2>
              <p>We’ll reply within 72 hours.</p>
              <button className="btn" onClick={() => set('idle')}>
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <label htmlFor="name">Full name</label>
              <input {...field('name')} autoComplete="name" />
              {errors.name && (
                <p role="alert" id="name-error">
                  {errors.name}
                </p>
              )}
              <label htmlFor="email">Email</label>
              <input {...field('email')} type="email" autoComplete="email" />
              {errors.email && (
                <p role="alert" id="email-error">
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
                {services.map((s) => (
                  <option key={s.id}>{s.name}</option>
                ))}
                <option>Other / Custom</option>
              </select>
              <label htmlFor="message">Project details</label>
              <textarea {...field('message')} rows={4} />
              {errors.message && (
                <p role="alert" id="message-error">
                  {errors.message}
                </p>
              )}
              {status === 'error' && (
                <p role="alert">
                  We couldn’t send your enquiry. Try again or email{' '}
                  <a href="mailto:info@noxstdio.com">info@noxstdio.com</a>.
                </p>
              )}
              <button className="btn" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send enquiry'} <ArrowUpRight size={18} />
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
