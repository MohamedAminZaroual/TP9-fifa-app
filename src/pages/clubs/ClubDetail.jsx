import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaArrowLeft } from "react-icons/fa";
import Avatar from "../../components/Avatar";
import PlayerCard from "../../components/PlayerCard";
import { finishedMatchsOf, clubWins } from "../../utils/stats";

export default function ClubDetail() {
  const { id } = useParams();
  const club = useSelector((state) => state.clubs.clubs.find((c) => c.id === Number(id)));
  const leagues = useSelector((state) => state.leagues.leagues);
  const players = useSelector((state) => state.players.players);
  const matchs = useSelector((state) => state.matchs.matchs);

  if (!club) return <p>Club introuvable.</p>;

  const league = leagues.find((l) => l.id === club.leagueId);
  const clubPlayers = players.filter((p) => p.clubId === club.id);

  return (
    <div>
      <Link className="btn btn-secondary" to="/clubs"><FaArrowLeft /> Retour</Link>
      <div className="grid stats">
        <div className="stat-box"><h2>{clubPlayers.length}</h2><p>Joueurs</p></div>
        <div className="stat-box"><h2>{finishedMatchsOf(matchs, club.id).length}</h2><p>Matchs joués</p></div>
        <div className="stat-box"><h2>{clubWins(matchs, club.id)}</h2><p>Matchs gagnés</p></div>
      </div>

      <div className="card center">
        <Avatar src={club.logo} name={club.abbreviation || club.name} size={110} />
        <h1>{club.name} ({club.abbreviation})</h1>
        <p><strong>Pays :</strong> {club.country} - <strong>Ville :</strong> {club.city}</p>
        <p><strong>Championnat :</strong> {league ? league.name : "Non défini"}</p>
      </div>

      <h2>Joueurs du club</h2>
      {clubPlayers.length === 0 ? (
        <p>Ce club n'a pas encore de joueurs.</p>
      ) : (
        <div className="grid">
          {clubPlayers.map((p) => (
            <PlayerCard key={p.id} player={p} />
          ))}
        </div>
      )}
    </div>
  );
}
