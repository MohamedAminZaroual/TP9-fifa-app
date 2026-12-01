import { Link } from "react-router-dom";
import { FaEdit, FaEye } from "react-icons/fa";
import Avatar from "./Avatar";

export default function PlayerCard({ player }) {
  return (
    <div className="card center">
      <Avatar src={player.photo} name={player.name} />
      <h3>{player.name}</h3>
      <p>Numéro : <strong>{player.number}</strong></p>
      <div className="actions">
        <Link className="btn btn-secondary" to={`/players/${player.id}/edit`}>
          <FaEdit /> Modifier
        </Link>
        <Link className="btn btn-primary" to={`/players/${player.id}`}>
          <FaEye /> Détail
        </Link>
      </div>
    </div>
  );
}
