export default function LeagueTable({ teams }) {
  return (
    <div className="table-wrap reveal">
      <table className="league-table">
        <caption>Tabla de posiciones Liga de Ascenso</caption>
        <thead>
          <tr>
            <th scope="col">Posición</th>
            <th scope="col">Equipo</th>
            <th scope="col">PJ</th>
            <th scope="col">PG</th>
            <th scope="col">PE</th>
            <th scope="col">PP</th>
            <th scope="col">PTS</th>
          </tr>
        </thead>
        <tbody>
          {teams.map((team) => (
            <tr key={team.team} className={team.team === 'Deportes Puerto Montt' ? 'highlight-row' : ''}>
              <td>{team.position}</td>
              <th scope="row">{team.team}</th>
              <td>{team.played}</td>
              <td>{team.won}</td>
              <td>{team.drawn}</td>
              <td>{team.lost}</td>
              <td>{team.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
