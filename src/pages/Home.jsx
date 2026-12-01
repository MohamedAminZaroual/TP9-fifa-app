import { useSelector } from "react-redux";
import { FaTrophy, FaShieldAlt, FaCalendarAlt, FaUsers } from "react-icons/fa";
import MatchCard from "../components/MatchCard";
import { STATUS } from "../utils/helpers";

export default function Home() {
  const leagues = useSelector((state) => state.leagues.leagues);
  const clubs = useSelector((state) => state.clubs.clubs);
  const players = useSelector((state) => state.players.players);
  const matchs = useSelector((state) => state.matchs.matchs);

  const upcoming = matchs
    .filter((m) => m.status === STATUS.UPCOMING)
    .sort((a, b) => `${a.date} ${a.time || ""}`.localeCompare(`${b.date} ${b.time || ""}`));

  return (
    <div>
      <h1>Accueil - Dashboard</h1>
      <div className="grid stats">
        <div className="stat-box"><FaTrophy /><h2>{leagues.length}</h2><p>Championnats</p></div>
        <div className="stat-box"><FaShieldAlt /><h2>{clubs.length}</h2><p>Clubs</p></div>
        <div className="stat-box"><FaCalendarAlt /><h2>{upcoming.length}</h2><p>Matchs à venir</p></div>
        <div className="stat-box"><FaUsers /><h2>{players.length}</h2><p>Joueurs</p></div>
      </div>

      <h2>Les 5 prochains matchs</h2>
      {upcoming.length === 0 ? (
        <p>Aucun match à venir.</p>
      ) : (
        <div className="grid">
          {upcoming.slice(0, 5).map((m) => (
            <MatchCard key={m.id} match={m} />
          ))}
        </div>
      )}
    </div>
  );
}
