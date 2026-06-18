import { ArrowRight } from 'lucide-react';

export default function NewsCard({ item }) {
  return (
    <article className="news-card reveal">
      <img src={item.image} alt="" loading="lazy" />
      <div className="news-card-body">
        <div className="card-meta">
          <span>{item.category}</span>
          <time dateTime="2026-06-18">{item.date}</time>
        </div>
        <h3>{item.title}</h3>
        <p>{item.excerpt}</p>
        <a href="#/noticias" className="text-link" aria-label={`Leer más: ${item.title}`}>
          Leer más
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
