import { ClientFrame, clientSites } from '../components/ClientFrame';
import { useParams } from 'react-router-dom';
import { Missing } from '../components/Layout';
export default function Landing() {
  const { id } = useParams();
  if (id && Object.hasOwn(clientSites, id)) return <ClientFrame id={id} standalone />;
  return <Missing />;
}
