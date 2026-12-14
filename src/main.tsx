import { createRoot, hydrateRoot } from 'react-dom/client';
import { createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom';
import { studioRoutes } from './App';
import './index.css';
// An open tab may still reference a route chunk from a previous build.
// Retry that destination once, without looping if the network is down.
window.addEventListener('vite:preloadError', (event) => {
  if (!navigator.onLine || history.state?.routeRetried) return;
  event.preventDefault();
  history.replaceState({ ...history.state, routeRetried: true }, '');
  location.reload();
});

const root = document.getElementById('root')!;
const router = createBrowserRouter(createRoutesFromElements(studioRoutes()));
const site = <RouterProvider router={router} />;
if (root.hasChildNodes()) hydrateRoot(root, site);
else createRoot(root).render(site);
