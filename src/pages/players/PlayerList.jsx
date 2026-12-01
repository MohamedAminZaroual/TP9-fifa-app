import { useState } from "react";
import { useSelector } from "react-redux";
import ListHeader from "../../components/ListHeader";
import PlayerCard from "../../components/PlayerCard";
import { POSITIONS } from "../../utils/helpers";

export default function PlayerList() {
  const players = useSelector((state) => state.players.players);
  const clubs = useSelector((state) => state.clubs.clubs);

  const [search, setSearch] = useState("");
  const [clubId, setClubId] = useState("all");
  const [position, setPosition] = useState("all");
  const [order, setOrder] = useState("name-asc");

  const shown = players
    .filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) &&
        (clubId === "all" || p.clubId === Number(clubId)) &&
        (position === "all" || p.position === position)
    )
    .sort((a, b) => {
      switch (order) {
        case "name-desc":
          return b.name.localeCompare(a.name);
        case "age-asc":
          return a.age - b.age;
        case "age-desc":
          return b.age - a.age;
        case "number-asc":
          return a.number - b.number;
        default:
          return a.name.localeCompare(b.name);
      }
    });

  return (
    <div>
      <ListHeader title="Joueurs" total={players.length} addLink="/addplayer" addLabel="Ajouter un joueur" />

      <div className="filters">
        <input placeholder="Rechercher par nom..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={clubId} onChange={(e) => setClubId(e.target.value)}>
          <option value="all">Tous les clubs</option>
          {clubs.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <select value={position} onChange={(e) => setPosition(e.target.value)}>
          <option value="all">Tous les postes</option>
          {POSITIONS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        <select value={order} onChange={(e) => setOrder(e.target.value)}>
          <option value="name-asc">Nom (A → Z)</option>
          <option value="name-desc">Nom (Z → A)</option>
          <option value="age-asc">Âge (croissant)</option>
          <option value="age-desc">Âge (décroissant)</option>
          <option value="number-asc">Numéro (croissant)</option>
        </select>
      </div>

      <div className="grid">
        {shown.map((p) => (
          <PlayerCard key={p.id} player={p} />
        ))}
      </div>
      {shown.length === 0 && <p>Aucun joueur trouvé.</p>}
    </div>
  );
}
