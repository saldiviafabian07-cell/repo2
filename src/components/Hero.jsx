import { CalendarDays, Newspaper } from 'lucide-react';

export default function Hero({ image }) {
  return (
    <section className="hero" aria-label="Portada Deportes Puerto Montt">
      <img
        className="hero-media"
        src={image}
        alt="Vista del Estadio Chinquihue de Puerto Montt durante un partido de fútbol"
      />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="container hero-content">
        <p className="eyebrow">Sitio oficial</p>
        <h1>Deportes Puerto Montt</h1>
        <p>Pasión, historia y orgullo del sur</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#/noticias">
            <Newspaper size={18} aria-hidden="true" />
            Ver noticias
          </a>
          <a className="btn btn-secondary" href="#/calendario">
            <CalendarDays size={18} aria-hidden="true" />
            Próximo partido
          </a>
        </div>
      </div>
    </section>
  );
}
