import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaArrowLeft } from "react-icons/fa";
import { addPlayer, updatePlayer } from "../../redux/actions/playerActions";
import { POSITIONS } from "../../utils/helpers";

const emptyForm = { name: "", age: "", position: "Attaquant", number: "", country: "", photo: "", clubId: "" };

export default function PlayerForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const player = useSelector((state) => state.players.players.find((p) => p.id === Number(id)));
  const players = useSelector((state) => state.players.players);
  const clubs = useSelector((state) => state.clubs.clubs);
  const [form, setForm] = useState(isEdit && player ? { ...player, clubId: String(player.clubId) } : emptyForm);
  const [error, setError] = useState("");

  if (isEdit && !player) return <p>Joueur introuvable.</p>;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      ...form,
      age: Number(form.age),
      number: Number(form.number),
      clubId: Number(form.clubId),
    };
  
    const numberTaken = players.some(
      (p) => p.clubId === data.clubId && p.number === data.number && p.id !== data.id
    );
    if (numberTaken) {
      setError("Ce numéro de maillot est déjà utilisé dans ce club");
      return;
    }
    dispatch(isEdit ? updatePlayer(data) : addPlayer(data));
    navigate("/players");
  };

  return (
    <div>
      <Link className="btn btn-secondary" to="/players"><FaArrowLeft /> Retour aux joueurs</Link>
      <form className="form-box" onSubmit={handleSubmit}>
        <h1>{isEdit ? "Modifier un joueur" : "Ajouter un joueur"}</h1>
        {error && <p className="error">{error}</p>}
        <label>Nom</label>
        <input name="name" value={form.name} onChange={handleChange} required />
        <label>Âge</label>
        <input type="number" min="15" max="50" name="age" value={form.age} onChange={handleChange} required />
        <label>Poste</label>
        <select name="position" value={form.position} onChange={handleChange}>
          {POSITIONS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        <label>Numéro de maillot</label>
        <input type="number" min="1" max="99" name="number" value={form.number} onChange={handleChange} required />
        <label>Pays d'origine</label>
        <input name="country" value={form.country} onChange={handleChange} required />
        <label>Photo (URL de l'image)</label>
        <input name="photo" value={form.photo} onChange={handleChange} />
        <label>Club</label>
        <select name="clubId" value={form.clubId} onChange={handleChange} required>
          <option value="">-- Choisir un club --</option>
          {clubs.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <button className="btn btn-primary" type="submit">{isEdit ? "Enregistrer" : "Ajouter"}</button>
      </form>
    </div>
  );
}
