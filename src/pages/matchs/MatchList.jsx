import { useState } from "react";
import { useSelector } from "react-redux";
import ListHeader from "../../components/ListHeader";
import MatchCard from "../../components/MatchCard";
import { STATUS } from "../../utils/helpers";

export default function MatchList() {
  const matchs = useSelector((state) => state.matchs.matchs);
  const leagues = useSelector((state) => state.leagues.leagues);

  const [status, setStatus] = useState("all");
  const [leagueId, setLeagueId] = useState("all");
  const [order, setOrder] = useState("date-asc");

  const shown = matchs
    .filter(
      (m) =>
        (status === "all" || m.status === status) &&
        (leagueId === "all" || m.leagueId === Number(leagueId))
    )
    .sort((a, b) => {
      const da = `${a.date} ${a.time || ""}`;
      const db = `${b.date} ${b.time || ""}`;
      return order === "date-asc" ? da.localeCompare(db) : db.localeCompare(da);
    });

  return (
    <div>
      <ListHeader title="Matchs" total={matchs.length} addLink="/addMatch" addLabel="Ajouter un match" />

      <div className="filters">
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">Tous les statuts</option>
          {Object.values(STATUS).map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select value={leagueId} onChange={(e) => setLeagueId(e.target.value)}>
          <option value="all">Tous les championnats</option>
          {leagues.map((l) => (
            <option key={l.id} value={l.id}>{l.name}</option>
          ))}
        </select>
        <select value={order} onChange={(e) => setOrder(e.target.value)}>
          <option value="date-asc">Date (plus ancien d'abord)</option>
          <option value="date-desc">Date (plus récent d'abord)</option>
        </select>
      </div>

      <div className="grid">
        {shown.map((m) => (
          <MatchCard key={m.id} match={m} />
        ))}
      </div>
      {shown.length === 0 && <p>Aucun match trouvé.</p>}
    </div>
  );
}
