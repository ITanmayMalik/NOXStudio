import { createRoot, hydrateRoot } from 'react-dom/client';
import { createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom';
import { studioRoutes } from './App';
import './index.css';
const root = document.getElementById('root')!;
const router = createBrowserRouter(createRoutesFromElements(studioRoutes()));
const site = <RouterProvider router={router} />;
if (root.hasChildNodes()) hydrateRoot(root, site);
else createRoot(root).render(site);
