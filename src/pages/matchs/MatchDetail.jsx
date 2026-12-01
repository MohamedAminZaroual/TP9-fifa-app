import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaArrowLeft, FaFutbol } from "react-icons/fa";
import { STATUS, STATUS_CLASS, formatDate } from "../../utils/helpers";
import { winnerId } from "../../utils/stats";

export default function MatchDetail() {
  const { id } = useParams();
  const match = useSelector((state) => state.matchs.matchs.find((m) => m.id === Number(id)));
  const leagues = useSelector((state) => state.leagues.leagues);
  const clubs = useSelector((state) => state.clubs.clubs);
  const players = useSelector((state) => state.players.players);

  if (!match) return <p>Match introuvable.</p>;

  const league = leagues.find((l) => l.id === match.leagueId);
  const home = clubs.find((c) => c.id === match.homeClubId);
  const away = clubs.find((c) => c.id === match.awayClubId);
  const upcoming = match.status === STATUS.UPCOMING;


  const duration = upcoming ? 0 : match.duration || 0;
  const homeScore = upcoming ? 0 : match.homeScore ?? 0;
  const awayScore = upcoming ? 0 : match.awayScore ?? 0;
  const homeScorers = upcoming ? [] : match.homeScorers || [];
  const awayScorers = upcoming ? [] : match.awayScorers || [];

  let winner = "Pas encore de vainqueur";
  if (match.status === STATUS.DONE) {
    const wid = winnerId(match);
    winner = wid ? clubs.find((c) => c.id === wid).name : "Match nul";
  }

  const playerName = (pid) => {
    const p = players.find((pl) => pl.id === pid);
    return p ? p.name : "Joueur inconnu";
  };

  const renderTeam = (title, club, score, scorers) => (
    <div className="card center">
      <p className="muted">{title}</p>
      <h2>{club ? club.name : "?"}</h2>
      <p className="score">{score}</p>
      <h4>Buteurs</h4>
      {scorers.length === 0 ? (
        <p className="muted">Aucun but</p>
      ) : (
        <ul className="scorers">
          {scorers.map((pid, index) => (
            <li key={index}><FaFutbol /> {playerName(pid)}</li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <div>
      <Link className="btn btn-secondary" to="/matchs"><FaArrowLeft /> Retour</Link>
      <div className="card">
        <h1>Détail du match</h1>
        <p><strong>Club gagnant :</strong> {winner}</p>
        <p><strong>Championnat :</strong> {league ? league.name : "?"}</p>
        <p><strong>Pays :</strong> {league ? league.country : "?"}</p>
        <p><strong>Date :</strong> {formatDate(match.date, match.time)}</p>
        <p><strong>Durée :</strong> {duration} min</p>
        <p><strong>Statut :</strong> <span className={`badge ${STATUS_CLASS[match.status]}`}>{match.status}</span></p>
      </div>
      <div className="grid two">
        {renderTeam("Club à domicile", home, homeScore, homeScorers)}
        {renderTeam("Club à l'extérieur", away, awayScore, awayScorers)}
      </div>
    </div>
  );
}
