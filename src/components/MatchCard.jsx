import { CalendarDays, Clock, MapPin } from 'lucide-react';

export default function MatchCard({ match }) {
  return (
    <article className="match-card reveal">
      <div className="match-meta">
        <span>{match.competition}</span>
        <span>{match.round}</span>
      </div>

      <div className="scoreboard" aria-label={`${match.homeTeam} vs ${match.awayTeam}`}>
        <div className="team team-home">
          <span className="team-crest crest-home" aria-hidden="true">
            DPM
          </span>
          <strong>{match.homeTeam}</strong>
        </div>

        <div className="versus">
          <span>VS</span>
        </div>

        <div className="team team-away">
          <span className="team-crest crest-away" aria-hidden="true">
            OSO
          </span>
          <strong>{match.awayTeam}</strong>
        </div>
      </div>

      <dl className="match-details">
        <div>
          <CalendarDays size={18} aria-hidden="true" />
          <dt>Fecha</dt>
          <dd>{match.date}</dd>
        </div>
        <div>
          <Clock size={18} aria-hidden="true" />
          <dt>Hora</dt>
          <dd>{match.time}</dd>
        </div>
        <div>
          <MapPin size={18} aria-hidden="true" />
          <dt>Estadio</dt>
          <dd>{match.stadium}</dd>
        </div>
      </dl>
    </article>
  );
}
