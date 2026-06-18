import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

const navItems = [
  { label: 'Inicio', href: '#/' },
  { label: 'Noticias', href: '#/noticias' },
  { label: 'Equipo', href: '#/equipo' },
  { label: 'Calendario', href: '#/calendario' },
  { label: 'Tabla', href: '#/tabla' },
  { label: 'Tienda', href: '#/tienda' },
  { label: 'Entradas', href: '#/entradas' },
  { label: 'Club', href: '#/club' },
];

function isActive(item, activeRoute) {
  if (item.href === '#/' && activeRoute === '/') return true;
  return item.href === `#${activeRoute}`;
}

export default function Navbar({ activeRoute }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Navegación principal">
        <a className="brand" href="#/" aria-label="Ir al inicio de Deportes Puerto Montt">
          <span className="club-mark" aria-hidden="true">
            <span>DPM</span>
          </span>
          <span className="brand-text">Deportes Puerto Montt</span>
        </a>

        <button
          className="icon-button nav-toggle"
          type="button"
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>

        <div className={`nav-panel ${isOpen ? 'is-open' : ''}`}>
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={isActive(item, activeRoute) ? 'is-active' : ''}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a className="btn btn-primary nav-cta" href="#/tienda" onClick={() => setIsOpen(false)}>
            <ShoppingBag size={17} aria-hidden="true" />
            Comprar ahora
          </a>
        </div>
      </nav>
    </header>
  );
}
