import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaEdit, FaEye } from "react-icons/fa";
import ListHeader from "../../components/ListHeader";
import Avatar from "../../components/Avatar";

export default function ClubList() {
  const clubs = useSelector((state) => state.clubs.clubs);
  const leagues = useSelector((state) => state.leagues.leagues);
  const players = useSelector((state) => state.players.players);

  const [search, setSearch] = useState("");
  const [leagueId, setLeagueId] = useState("all");
  const [minPlayers, setMinPlayers] = useState("");
  const [order, setOrder] = useState("name-asc");

  const countPlayers = (clubId) => players.filter((p) => p.clubId === clubId).length;

  const shown = clubs
    .filter(
      (c) =>
        c.name.toLowerCase().includes(search.toLowerCase()) &&
        (leagueId === "all" || c.leagueId === Number(leagueId)) &&
        countPlayers(c.id) >= Number(minPlayers || 0)
    )
    .sort((a, b) => {
      switch (order) {
        case "name-desc":
          return b.name.localeCompare(a.name);
        case "players-desc":
          return countPlayers(b.id) - countPlayers(a.id);
        case "players-asc":
          return countPlayers(a.id) - countPlayers(b.id);
        default:
          return a.name.localeCompare(b.name);
      }
    });

  return (
    <div>
      <ListHeader title="Clubs" total={clubs.length} addLink="/addclub" addLabel="Ajouter un club" />

      <div className="filters">
        <input placeholder="Rechercher par nom..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={leagueId} onChange={(e) => setLeagueId(e.target.value)}>
          <option value="all">Tous les championnats</option>
          {leagues.map((l) => (
            <option key={l.id} value={l.id}>{l.name}</option>
          ))}
        </select>
        <input
          type="number"
          min="0"
          placeholder="Nombre de joueurs min."
          value={minPlayers}
          onChange={(e) => setMinPlayers(e.target.value)}
        />
        <select value={order} onChange={(e) => setOrder(e.target.value)}>
          <option value="name-asc">Nom (A → Z)</option>
          <option value="name-desc">Nom (Z → A)</option>
          <option value="players-desc">Joueurs (plus → moins)</option>
          <option value="players-asc">Joueurs (moins → plus)</option>
        </select>
      </div>

      <div className="grid">
        {shown.map((c) => (
          <div className="card center" key={c.id}>
            <Avatar src={c.logo} name={c.abbreviation || c.name} />
            <h3>{c.name}</h3>
            <p className="muted">{countPlayers(c.id)} joueur(s)</p>
            <div className="actions">
              <Link className="btn btn-secondary" to={`/clubs/${c.id}/edit`}><FaEdit /> Modifier</Link>
              <Link className="btn btn-primary" to={`/clubs/${c.id}`}><FaEye /> Détail</Link>
            </div>
          </div>
        ))}
      </div>
      {shown.length === 0 && <p>Aucun club trouvé.</p>}
    </div>
  );
}
