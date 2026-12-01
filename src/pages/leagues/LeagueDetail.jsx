import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaArrowLeft } from "react-icons/fa";

export default function LeagueDetail() {
  const { id } = useParams();
  const league = useSelector((state) => state.leagues.leagues.find((l) => l.id === Number(id)));
  const clubs = useSelector((state) => state.clubs.clubs);
  const matchs = useSelector((state) => state.matchs.matchs);

  if (!league) return <p>Championnat introuvable.</p>;


  const nbClubs = clubs.filter((c) => c.leagueId === league.id).length;
  const nbMatchs = matchs.filter((m) => m.leagueId === league.id).length;

  return (
    <div>
      <Link className="btn btn-secondary" to="/leagues"><FaArrowLeft /> Retour</Link>
      <div className="grid stats">
        <div className="stat-box"><h2>{nbMatchs}</h2><p>Matchs</p></div>
        <div className="stat-box"><h2>{nbClubs}</h2><p>Clubs</p></div>
      </div>
      <div className="card">
        <h1>{league.name}</h1>
        <p><strong>Pays :</strong> {league.country}</p>
        <p><strong>Saison :</strong> {league.season}</p>
        <p><strong>Année :</strong> {league.year}</p>
        <p><strong>Statut :</strong> {league.status}</p>
      </div>
    </div>
  );
}
