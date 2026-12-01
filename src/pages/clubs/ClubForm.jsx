import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaArrowLeft } from "react-icons/fa";
import { addClub, updateClub } from "../../redux/actions/clubActions";

const emptyForm = { name: "", abbreviation: "", country: "", city: "", logo: "", leagueId: "" };

export default function ClubForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const club = useSelector((state) => state.clubs.clubs.find((c) => c.id === Number(id)));
  const leagues = useSelector((state) => state.leagues.leagues);
  const [form, setForm] = useState(isEdit && club ? { ...club, leagueId: String(club.leagueId) } : emptyForm);

  if (isEdit && !club) return <p>Club introuvable.</p>;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...form, leagueId: Number(form.leagueId) };
    dispatch(isEdit ? updateClub(data) : addClub(data));
    navigate("/clubs");
  };

  return (
    <div>
      <Link className="btn btn-secondary" to="/clubs"><FaArrowLeft /> Retour aux clubs</Link>
      <form className="form-box" onSubmit={handleSubmit}>
        <h1>{isEdit ? "Modifier un club" : "Ajouter un club"}</h1>
        <label>Nom</label>
        <input name="name" value={form.name} onChange={handleChange} required />
        <label>Abréviation</label>
        <input name="abbreviation" maxLength="4" value={form.abbreviation} onChange={handleChange} required />
        <label>Pays</label>
        <input name="country" value={form.country} onChange={handleChange} required />
        <label>Ville</label>
        <input name="city" value={form.city} onChange={handleChange} required />
        <label>Logo (URL de l'image)</label>
        <input name="logo" value={form.logo} onChange={handleChange} />
        <label>Championnat</label>
        <select name="leagueId" value={form.leagueId} onChange={handleChange} required>
          <option value="">-- Choisir un championnat --</option>
          {leagues.map((l) => (
            <option key={l.id} value={l.id}>{l.name}</option>
          ))}
        </select>
        <button className="btn btn-primary" type="submit">{isEdit ? "Enregistrer" : "Ajouter"}</button>
      </form>
    </div>
  );
}
