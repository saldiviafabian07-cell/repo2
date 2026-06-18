import { ArrowRight } from 'lucide-react';
import Hero from '../components/Hero.jsx';
import MatchCard from '../components/MatchCard.jsx';
import NewsCard from '../components/NewsCard.jsx';
import PlayerCard from '../components/PlayerCard.jsx';
import LeagueTable from '../components/LeagueTable.jsx';
import { calendar, images, news, nextMatch, players, standings } from '../data.js';

export default function Home() {
  return (
    <>
      <Hero image={images.hero} />

      <section className="section section-narrow" aria-labelledby="next-match-title">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Próximo partido</p>
            <h2 id="next-match-title">La próxima escala en el Chinquihue</h2>
          </div>
          <MatchCard match={nextMatch} />
        </div>
      </section>

      <section className="section muted" id="noticias" aria-labelledby="news-title">
        <div className="container">
          <div className="section-heading split">
            <div>
              <p className="eyebrow">Noticias</p>
              <h2 id="news-title">Actualidad albiverde</h2>
            </div>
            <a className="text-link" href="#/noticias">
              Todas las noticias <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="news-grid">
            {news.map((item) => (
              <NewsCard item={item} key={item.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="equipo" aria-labelledby="team-title">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Primer equipo</p>
            <h2 id="team-title">Plantel profesional</h2>
          </div>
          <div className="squad-groups">
            {Object.entries(players).map(([group, groupPlayers]) => (
              <section className="squad-group" key={group} aria-labelledby={`group-${group}`}>
                <h3 id={`group-${group}`}>{group}</h3>
                <div className="player-grid">
                  {groupPlayers.map((player) => (
                    <PlayerCard player={player} key={player.id} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="section muted" id="calendario" aria-labelledby="calendar-title">
        <div className="container two-column">
          <div>
            <div className="section-heading">
              <p className="eyebrow">Calendario</p>
              <h2 id="calendar-title">Fixture reciente y próximos desafíos</h2>
            </div>
            <div className="table-wrap reveal">
              <table className="schedule-table">
                <caption>Calendario Deportes Puerto Montt</caption>
                <thead>
                  <tr>
                    <th scope="col">Fecha</th>
                    <th scope="col">Rival</th>
                    <th scope="col">Local/Visita</th>
                    <th scope="col">Resultado</th>
                  </tr>
                </thead>
                <tbody>
                  {calendar.map((match) => (
                    <tr key={match.id}>
                      <td>{match.date}</td>
                      <th scope="row">{match.rival}</th>
                      <td>{match.venue}</td>
                      <td>{match.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="calendar-callout reveal">
            <span className="club-mark large" aria-hidden="true">
              <span>DPM</span>
            </span>
            <h3>Entradas disponibles</h3>
            <p>Reserva tu lugar para el próximo partido en casa y acompaña al equipo desde la tribuna.</p>
            <a className="btn btn-secondary" href="#/entradas">
              Comprar entradas
            </a>
          </div>
        </div>
      </section>

      <section className="section" id="tabla" aria-labelledby="standings-title">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Tabla de posiciones</p>
            <h2 id="standings-title">Liga de Ascenso</h2>
          </div>
          <LeagueTable teams={standings} />
        </div>
      </section>

      <section className="section club-preview" aria-labelledby="history-title">
        <div className="container story-grid">
          <img
            src={images.angelmo}
            alt="Vista de Angelmó en Puerto Montt"
            loading="lazy"
          />
          <div className="story-content reveal">
            <p className="eyebrow">Historia del club</p>
            <h2 id="history-title">Una identidad nacida entre el mar, la lluvia y el Chinquihue</h2>
            <p>
              Fundado el 6 de mayo de 1983, Deportes Puerto Montt representa a una ciudad puerto que
              entiende el fútbol como punto de encuentro. Su casa, el Estadio Chinquihue, mira hacia el
              Canal de Tenglo y concentra una relación muy propia del sur: comunidad, trabajo y pertenencia.
            </p>
            <a className="btn btn-outline" href="#/club">
              Conocer el club
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
