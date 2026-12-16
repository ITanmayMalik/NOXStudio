import type { Project } from '../constants';

const regions: Record<string, string> = {
  'british columbia': 'BC', bc: 'BC', alberta: 'AB', ab: 'AB',
  ontario: 'ON', on: 'ON', 'new york': 'NY', ny: 'NY',
  california: 'CA', ca: 'CA', texas: 'TX', tx: 'TX', tennessee: 'TN', tn: 'TN',
};

export function formatProjectLocation(location = '') {
  if (/remote/i.test(location)) return 'Canada (remote)';
  const parts = location.split(',').map(part => part.trim());
  const city = parts[0].toLowerCase().replace(/\b\w/g, char => char.toUpperCase());
  const region = regions[parts[1]?.toLowerCase()];
  if (region) return `${city}, ${region}`;
  if (/^(united states|usa)$/i.test(parts[1] ?? '')) return `${city}, USA`;
  return location;
}

export function projectYear(project: Project) {
  return project.year?.match(/\b\d{4}\b/)?.[0] ?? 'Ongoing';
}

export function projectWhenWhere(project: Project) {
  const year = projectYear(project);
  const location = formatProjectLocation(project.location);
  return location ? `${location} • ${year}` : year;
}

export function ProjectFacts({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <dl className={'mono facts' + (compact ? ' facts--compact' : '')} aria-label="Project details">
      <div><dt className="sr">Client</dt><dd>{project.client}</dd></div>
      <div><dt className="sr">Services</dt><dd>{project.category}</dd></div>
      <div><dt className="sr">Location</dt><dd>{formatProjectLocation(project.location)}</dd></div>
      <div><dt className="sr">Year</dt><dd>{projectYear(project)}</dd></div>
    </dl>
  );
}
