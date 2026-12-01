import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";

export default function ListHeader({ title, total, addLink, addLabel }) {
  return (
    <div className="list-header">
      <div>
        <h1>{title}</h1>
        <p>
          Nombre total : <strong>{total}</strong>
        </p>
      </div>
      <Link className="btn btn-primary" to={addLink}>
        <FaPlus /> {addLabel}
      </Link>
    </div>
  );
}
