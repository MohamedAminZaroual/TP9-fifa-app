import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaEdit, FaEye } from "react-icons/fa";
import { STATUS, STATUS_CLASS, formatDate } from "../utils/helpers";

export default function MatchCard({ match }) {
  const clubs = useSelector((state) => state.clubs.clubs);
  const home = clubs.find((c) => c.id === match.homeClubId);
  const away = clubs.find((c) => c.id === match.awayClubId);

  return (
    <div className="card center">
      <div className="teams">
        <strong>{home ? home.name : "?"}</strong>
        <span className="vs">VS</span>
        <strong>{away ? away.name : "?"}</strong>
      </div>
      <p className="muted">{formatDate(match.date, match.time)}</p>
      <span className={`badge ${STATUS_CLASS[match.status]}`}>{match.status}</span>
      {match.status === STATUS.DONE && (
        <p className="score">
          {match.homeScore} - {match.awayScore}
        </p>
      )}
      <div className="actions">
        <Link className="btn btn-secondary" to={`/matchs/${match.id}/edit`}>
          <FaEdit /> Modifier
        </Link>
        <Link className="btn btn-primary" to={`/matchs/${match.id}`}>
          <FaEye /> Détail
        </Link>
      </div>
    </div>
  );
}
