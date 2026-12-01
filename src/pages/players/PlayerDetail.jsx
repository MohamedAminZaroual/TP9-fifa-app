import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaArrowLeft } from "react-icons/fa";
import Avatar from "../../components/Avatar";
import { finishedMatchsOf, playerGoals } from "../../utils/stats";

export default function PlayerDetail() {
  const { id } = useParams();
  const player = useSelector((state) => state.players.players.find((p) => p.id === Number(id)));
  const clubs = useSelector((state) => state.clubs.clubs);
  const matchs = useSelector((state) => state.matchs.matchs);

  if (!player) return <p>Joueur introuvable.</p>;

  const club = clubs.find((c) => c.id === player.clubId);

  return (
    <div>
      <Link className="btn btn-secondary" to="/players"><FaArrowLeft /> Retour</Link>
      <div className="grid stats">
        {/* matchs joués = matchs terminés de son club */}
        <div className="stat-box"><h2>{finishedMatchsOf(matchs, player.clubId).length}</h2><p>Matchs joués</p></div>
        <div className="stat-box"><h2>{playerGoals(matchs, player.id)}</h2><p>Buts</p></div>
      </div>
      <div className="card center">
        <Avatar src={player.photo} name={player.name} size={110} />
        <h1>{player.name}</h1>
        <p><strong>Pays d'origine :</strong> {player.country}</p>
        <p><strong>Club :</strong> {club ? <Link to={`/clubs/${club.id}`}>{club.name}</Link> : "Sans club"}</p>
        <p><strong>Position :</strong> {player.position}</p>
        <p><strong>Numéro :</strong> {player.number}</p>
        <p><strong>Âge :</strong> {player.age} ans</p>
      </div>
    </div>
  );
}
