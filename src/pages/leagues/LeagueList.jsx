import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaEdit, FaEye } from "react-icons/fa";
import ListHeader from "../../components/ListHeader";

export default function LeagueList() {
  const { leagues, loading } = useSelector((state) => state.leagues);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [order, setOrder] = useState("asc");

  const shown = leagues
    .filter(
      (l) =>
        l.name.toLowerCase().includes(search.toLowerCase()) &&
        (status === "all" || l.status === status)
    )
    .sort((a, b) => (order === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)));

  return (
    <div>
      <ListHeader title="Championnats" total={leagues.length} addLink="/addLeague" addLabel="Ajouter un championnat" />

      <div className="filters">
        <input placeholder="Rechercher par nom..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">Tous les statuts</option>
          <option value="active">Active</option>
          <option value="suspendu">Suspendu</option>
        </select>
        <select value={order} onChange={(e) => setOrder(e.target.value)}>
          <option value="asc">Nom (A → Z)</option>
          <option value="desc">Nom (Z → A)</option>
        </select>
      </div>

      {loading && <p>Chargement des championnats...</p>}
      <div className="grid">
        {shown.map((l) => (
          <div className="card" key={l.id}>
            <h3>{l.name}</h3>
            <p>Pays : {l.country}</p>
            <p>Saison : {l.season}</p>
            <span className={`badge ${l.status === "active" ? "badge-green" : "badge-orange"}`}>{l.status}</span>
            <div className="actions">
              <Link className="btn btn-secondary" to={`/leagues/${l.id}/edit`}><FaEdit /> Modifier</Link>
              <Link className="btn btn-primary" to={`/leagues/${l.id}`}><FaEye /> Détail</Link>
            </div>
          </div>
        ))}
      </div>
      {!loading && shown.length === 0 && <p>Aucun championnat trouvé.</p>}
    </div>
  );
}
