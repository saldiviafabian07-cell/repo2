import { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import Tickets from './pages/Tickets.jsx';
import Club from './pages/Club.jsx';

const routes = {
  '/': Home,
  '/tienda': Shop,
  '/entradas': Tickets,
  '/club': Club,
};

const homeSections = new Set(['/noticias', '/equipo', '/calendario', '/tabla']);

function getHash() {
  return window.location.hash.replace(/^#/, '') || '/';
}

export default function App() {
  const [hash, setHash] = useState(getHash);

  useEffect(() => {
    const onHashChange = () => setHash(getHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const routePath = useMemo(() => {
    if (homeSections.has(hash)) return '/';
    return routes[hash] ? hash : '/';
  }, [hash]);

  const Page = routes[routePath];

  useEffect(() => {
    if (homeSections.has(hash)) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
      }
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [hash, routePath]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Saltar al contenido
      </a>
      <Navbar activeRoute={routePath} />
      <main id="main-content">
        <Page />
      </main>
      <Footer />
    </>
  );
}
