import { draftFrameSites } from '../portfolioDrafts';
import { useState } from 'react';

export const clientSites: Record<string, { name: string; folder: string; localSite?: boolean }> = {
  ...draftFrameSites,
  'brand-identity': { name: 'Driftline', folder: 'drift' },
  'startup-marketing': { name: 'Outset', folder: 'outset' },
  'photography-portfolio': { name: 'Ridge Index', folder: 'ridge' },
  'clothingsite-toronto': { name: 'Miroir', folder: 'miroir' },
  'artisan-bakery': { name: 'Proof & Grain', folder: 'proof' },
  'event-hosting': { name: 'The Vesper', folder: 'vesper' },
  'vancouver-ice-cream': { name: 'Sundae Club', folder: 'sundae' },
  'la-clothing-brand': { name: 'Relay Dept.', folder: 'relay' },
  'catering-service-edmonton': { name: 'Gatherwell', folder: 'gather' },
  'cafe-upgrade': { name: 'Stillwater Coffee House', folder: 'stillwater' },
  'plumbing-service': { name: 'Bendwell Plumbing', folder: 'bendwell' },
};

export function ClientFrame({ id, standalone = false }: { id: string; standalone?: boolean }) {
  const [phone, setPhone] = useState(false);
  const site = clientSites[id];
  const frame = (
    <iframe
      className={standalone ? 'full-sample' : 'live-sample'}
      title={site.name + ' interactive homepage'}
      src={'/samples/' + site.folder + '/index.html'}
      loading={standalone ? 'eager' : 'lazy'}
      sandbox="allow-scripts"
      referrerPolicy="no-referrer"
    />
  );
  if (standalone)
    return (
      <>
        <title>{`${site.name} Preview | NOX Studio`}</title>
        <meta name="description" content={site.name + ' homepage concept by NOX Studio. An interactive portfolio preview with illustrative names, photography and business details.'} />
        <meta name="keywords" content={site.name + ', NOX Studio, web design preview, portfolio concept, Edmonton web design'} />
        <link rel="canonical" href={'https://www.noxstdio.com/portfolio/' + id} />
        <h1 className="sr">{site.name} interactive homepage</h1>
        {frame}
      </>
    );
  return (
    <figure className="client-window">
      <div className="browser-bar">
        <span className="mono">{site.name}</span>
        <button type="button" className="mono" aria-pressed={phone} onClick={() => setPhone(!phone)}>
          Phone view
        </button>
      </div>
      <div className={phone ? 'browser-content phone-size' : 'browser-content'}>{frame}</div>
      <figcaption>
        The name, logo and images have been changed, using stock photography, to protect the client's identity.
      </figcaption>
    </figure>
  );
}
