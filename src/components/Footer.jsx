import { Facebook, Instagram, Mail, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <a className="brand footer-brand" href="#/" aria-label="Ir al inicio">
            <span className="club-mark" aria-hidden="true">
              <span>DPM</span>
            </span>
            <span className="brand-text">Deportes Puerto Montt</span>
          </a>
          <p>Club profesional chileno, orgullo de Puerto Montt y de la Región de Los Lagos.</p>
          <p className="photo-credit">
            Fotografías: Estadio Chinquihue y Puerto Montt vía Wikimedia Commons.
          </p>
        </div>
        <div className="footer-links">
          <h2>Club</h2>
          <a href="#/noticias">Noticias</a>
          <a href="#/equipo">Equipo</a>
          <a href="#/tienda">Tienda</a>
          <a href="#/entradas">Entradas</a>
        </div>
        <div className="social-links" aria-label="Redes sociales">
          <h2>Redes sociales</h2>
          <div>
            <a href="https://www.facebook.com/DPMChile/" aria-label="Facebook Deportes Puerto Montt">
              <Facebook size={20} aria-hidden="true" />
            </a>
            <a href="https://www.instagram.com/dpmchile/" aria-label="Instagram Deportes Puerto Montt">
              <Instagram size={20} aria-hidden="true" />
            </a>
            <a href="https://www.youtube.com/" aria-label="YouTube Deportes Puerto Montt">
              <Youtube size={20} aria-hidden="true" />
            </a>
            <a href="mailto:contacto@dpmchile.cl" aria-label="Correo Deportes Puerto Montt">
              <Mail size={20} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">© 2026 Deportes Puerto Montt</div>
    </footer>
  );
}
