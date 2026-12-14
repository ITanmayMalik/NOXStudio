import { useParams } from 'react-router-dom';
import { Missing } from '../components/Layout';
import Food from './sites/Food';
import Apparel from './sites/Apparel';
import { Catering, Events } from './sites/Events';
import { Plumbing, Technology, Marketing } from './sites/Services';
import Photo from './sites/Photo';

export default function Landing() {
  const { id } = useParams();
  switch (id) {
    case 'cafe-upgrade':
      return <Food id={id} kind="coffee" />;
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
    case 'plumbing-service':
      return <Plumbing id={id} />;
    case 'startup-marketing':
      return <Marketing id={id} />;
    default:
      return <Missing />;
  }
}
