import { images } from '../data.js';

export default function PlayerCard({ player }) {
  return (
    <article className="player-card reveal">
      <div className="player-photo">
        <img src={images.playerCardBg} alt="" loading="lazy" />
        <span className="player-number-large">{player.number}</span>
        <span className="player-card-label">DPM</span>
      </div>
      <div className="player-info">
        <h3>{player.name}</h3>
        <p>{player.position}</p>
      </div>
    </article>
  );
}
