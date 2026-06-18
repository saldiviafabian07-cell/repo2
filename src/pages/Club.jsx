import { Anchor, Calendar, MapPinned, Trophy } from 'lucide-react';
import { images } from '../data.js';

export default function Club() {
  return (
    <section className="page-shell club-page" aria-labelledby="club-title">
      <div className="container">
        <div className="page-heading">
          <p className="eyebrow">Club</p>
          <h1 id="club-title">Historia, ciudad y pertenencia</h1>
          <p>
            Deportes Puerto Montt nació desde el corazón de la Región de Los Lagos y mantiene una identidad
            ligada al puerto, al trabajo local y a las tardes de fútbol junto al Canal de Tenglo.
          </p>
        </div>

        <div className="club-hero-grid">
          <img src={images.city} alt="Vista panorámica de Puerto Montt" />
          <div className="club-facts reveal" aria-label="Datos del club">
            <article>
              <Calendar size={21} aria-hidden="true" />
              <span>Fundación</span>
              <strong>6 de mayo de 1983</strong>
            </article>
            <article>
              <MapPinned size={21} aria-hidden="true" />
              <span>Estadio</span>
              <strong>Regional de Chinquihue</strong>
            </article>
            <article>
              <Anchor size={21} aria-hidden="true" />
              <span>Ciudad</span>
              <strong>Puerto Montt, Los Lagos</strong>
            </article>
            <article>
              <Trophy size={21} aria-hidden="true" />
              <span>Identidad</span>
              <strong>Orgullo del sur</strong>
            </article>
          </div>
        </div>

        <div className="history-copy reveal">
          <h2>El club de una ciudad puerto</h2>
          <p>
            La institución fue fundada en 1983 y rápidamente se convirtió en una referencia deportiva para
            Puerto Montt. Su relación con la ciudad supera el resultado del fin de semana: cada partido en el
            Chinquihue convoca familias, barrios y generaciones que reconocen al equipo como parte del paisaje
            cotidiano del sur de Chile.
          </p>
          <p>
            El estadio, ubicado frente al entorno costero de la comuna, refuerza esa identidad. Lluvia, viento,
            mar y tribuna forman parte del relato de un club que mira hacia su comunidad y que entiende la
            competencia profesional como una forma de representar a toda la zona.
          </p>
        </div>

        <div className="values-grid">
          <article className="value-card reveal">
            <h3>Formación</h3>
            <p>Trabajo con jóvenes del sur, sentido de pertenencia y proyección deportiva.</p>
          </article>
          <article className="value-card reveal">
            <h3>Comunidad</h3>
            <p>Una institución conectada con familias, colegios, barrios y organizaciones locales.</p>
          </article>
          <article className="value-card reveal">
            <h3>Competencia</h3>
            <p>Un plantel profesional preparado para representar a Puerto Montt con intensidad y respeto.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
