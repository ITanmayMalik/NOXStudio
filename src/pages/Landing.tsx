import { ClientFrame, clientSites } from '../components/ClientFrame';
import { useParams } from 'react-router-dom';
import { Missing } from '../components/Layout';
import Food from './sites/Food';
import Apparel from './sites/Apparel';
import { Catering, Events } from './sites/Events';
import { Technology, Marketing } from './sites/Services';
import Photo from './sites/Photo';

export default function Landing() {
  const { id } = useParams();
  if (id && Object.hasOwn(clientSites, id)) return <ClientFrame id={id} standalone />;
  switch (id) {
    case 'artisan-bakery':
      return <Food id={id} kind="loaf" />;
    case 'vancouver-ice-cream':
      return <Food id={id} kind="scoop" />;
    case 'brand-identity':
      return <Apparel id={id} kind="hood" />;
    case 'clothingsite-toronto':
      return <Apparel id={id} kind="textile" />;
    case 'la-clothing-brand':
      return <Apparel id={id} kind="track" />;
    case 'photography-portfolio':
      return <Photo id={id} />;
    case 'event-hosting':
      return <Events id={id} />;
    case 'catering-service-edmonton':
      return <Catering id={id} />;
    case 'website-redesign':
      return <Technology id={id} />;
    case 'startup-marketing':
      return <Marketing id={id} />;
    default:
      return <Missing />;
  }
}
