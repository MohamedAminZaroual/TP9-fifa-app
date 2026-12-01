import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaArrowLeft } from "react-icons/fa";
import { addMatch, updateMatch } from "../../redux/actions/matchActions";
import { STATUS } from "../../utils/helpers";

const emptyForm = {
  leagueId: "",
  homeClubId: "",
  awayClubId: "",
  date: "",
  time: "",
  status: STATUS.UPCOMING,
  homeScore: 0,
  awayScore: 0,
  duration: 0,
  homeScorers: [],
  awayScorers: [],
};

const toScore = (value) => Math.min(Math.max(Number(value) || 0, 0), 20);

export default function MatchForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const match = useSelector((state) => state.matchs.matchs.find((m) => m.id === Number(id)));
  const leagues = useSelector((state) => state.leagues.leagues);
  const clubs = useSelector((state) => state.clubs.clubs);
  const players = useSelector((state) => state.players.players);

  const [form, setForm] = useState(
    isEdit && match
      ? {
          leagueId: String(match.leagueId),
          homeClubId: String(match.homeClubId),
          awayClubId: String(match.awayClubId),
          date: match.date,
          time: match.time || "",
          status: match.status,
          homeScore: match.homeScore ?? 0,
          awayScore: match.awayScore ?? 0,
          duration: match.duration || 0,
          homeScorers: (match.homeScorers || []).map(String),
          awayScorers: (match.awayScorers || []).map(String),
        }
      : emptyForm
  );
  const [error, setError] = useState("");

  if (isEdit && !match) return <p>Match introuvable.</p>;

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...form, [name]: value };
    // si on change un club, ses buteurs ne sont plus valables
    if (name === "homeClubId") {
      next.homeScorers = [];
      if (value === form.awayClubId) next.awayClubId = "";
    }
    if (name === "awayClubId") next.awayScorers = [];
    setForm(next);
  };

  // quand le championnat change, on réinitialise les clubs
  const handleLeagueChange = (e) =>
    setForm({ ...form, leagueId: e.target.value, homeClubId: "", awayClubId: "", homeScorers: [], awayScorers: [] });

  const setScorer = (side, index, value) => {
    const list = [...form[side]];
    list[index] = value;
    setForm({ ...form, [side]: list });
  };

  const leagueClubs = clubs.filter((c) => c.leagueId === Number(form.leagueId));
  const awayOptions = leagueClubs.filter((c) => String(c.id) !== form.homeClubId);
  const homePlayers = players.filter((p) => p.clubId === Number(form.homeClubId));
  const awayPlayers = players.filter((p) => p.clubId === Number(form.awayClubId));

  const nbHome = toScore(form.homeScore);
  const nbAway = toScore(form.awayScore);
  const showResult = isEdit && form.status !== STATUS.UPCOMING;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.homeClubId === form.awayClubId) {
      setError("Le club à domicile et le club à l'extérieur doivent être différents");
      return;
    }
    const upcoming = form.status === STATUS.UPCOMING;
    const data = {
      leagueId: Number(form.leagueId),
      homeClubId: Number(form.homeClubId),
      awayClubId: Number(form.awayClubId),
      date: form.date,
      time: form.time,
      status: form.status,
      // match "À venir" : pas de score, pas de buteurs, durée = 0
      homeScore: upcoming ? null : nbHome,
      awayScore: upcoming ? null : nbAway,
      duration: upcoming ? 0 : Number(form.duration) || 0,
      homeScorers: upcoming ? [] : form.homeScorers.slice(0, nbHome).filter(Boolean).map(Number),
      awayScorers: upcoming ? [] : form.awayScorers.slice(0, nbAway).filter(Boolean).map(Number),
    };
    dispatch(isEdit ? updateMatch({ ...data, id: match.id }) : addMatch(data));
    navigate("/matchs");
  };

  const renderScorers = (label, side, count, options) => (
    <div>
      {count > 0 && <label>{label}</label>}
      {Array.from({ length: count }).map((_, i) => (
        <select key={i} value={form[side][i] || ""} onChange={(e) => setScorer(side, i, e.target.value)}>
          <option value="">-- Buteur du but {i + 1} --</option>
          {options.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      ))}
    </div>
  );

  return (
    <div>
      <Link className="btn btn-secondary" to="/matchs"><FaArrowLeft /> Retour aux matchs</Link>
      <form className="form-box" onSubmit={handleSubmit}>
        <h1>{isEdit ? "Modifier un match" : "Ajouter un match"}</h1>
        {error && <p className="error">{error}</p>}

        <label>Championnat</label>
        <select name="leagueId" value={form.leagueId} onChange={handleLeagueChange} required>
          <option value="">-- Choisir un championnat --</option>
          {leagues.map((l) => (
            <option key={l.id} value={l.id}>{l.name}</option>
          ))}
        </select>

        <label>Club à domicile</label>
        <select name="homeClubId" value={form.homeClubId} onChange={handleChange} required disabled={!form.leagueId}>
          <option value="">-- Choisir le club à domicile --</option>
          {leagueClubs.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        <label>Club à l'extérieur</label>
        <select name="awayClubId" value={form.awayClubId} onChange={handleChange} required disabled={!form.homeClubId}>
          <option value="">-- Choisir le club à l'extérieur --</option>
          {awayOptions.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        <label>Date</label>
        <input type="date" name="date" value={form.date} onChange={handleChange} required />
        <label>Heure</label>
        <input type="time" name="time" value={form.time} onChange={handleChange} required />

        <label>Statut</label>
        {isEdit ? (
          <select name="status" value={form.status} onChange={handleChange}>
            {Object.values(STATUS).map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        ) : (
          <input value={STATUS.UPCOMING} disabled />
        )}

        {showResult && (
          <>
            <label>Durée jouée (minutes)</label>
            <input type="number" min="0" max="150" name="duration" value={form.duration} onChange={handleChange} />

            <label>Score du club à domicile</label>
            <input type="number" min="0" max="20" name="homeScore" value={form.homeScore} onChange={handleChange} />
            {renderScorers("Buteurs du club à domicile", "homeScorers", nbHome, homePlayers)}

            <label>Score du club à l'extérieur</label>
            <input type="number" min="0" max="20" name="awayScore" value={form.awayScore} onChange={handleChange} />
            {renderScorers("Buteurs du club à l'extérieur", "awayScorers", nbAway, awayPlayers)}
          </>
        )}

        <button className="btn btn-primary" type="submit">{isEdit ? "Enregistrer" : "Ajouter"}</button>
      </form>
    </div>
  );
}
