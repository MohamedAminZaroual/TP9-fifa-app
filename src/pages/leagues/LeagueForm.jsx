import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaArrowLeft } from "react-icons/fa";
import { addLeague, updateLeague } from "../../redux/actions/leagueActions";

const emptyForm = { name: "", country: "", season: "", year: new Date().getFullYear(), status: "active" };


export default function LeagueForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const league = useSelector((state) => state.leagues.leagues.find((l) => l.id === Number(id)));
  const [form, setForm] = useState(isEdit && league ? { ...league } : emptyForm);

  if (isEdit && !league) return <p>Championnat introuvable.</p>;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...form, year: Number(form.year) };
    dispatch(isEdit ? updateLeague(data) : addLeague(data));
    navigate("/leagues");
  };

  return (
    <div>
      <Link className="btn btn-secondary" to="/leagues"><FaArrowLeft /> Retour aux championnats</Link>
      <form className="form-box" onSubmit={handleSubmit}>
        <h1>{isEdit ? "Modifier un championnat" : "Ajouter un championnat"}</h1>
        <label>Nom</label>
        <input name="name" value={form.name} onChange={handleChange} required />
        <label>Pays</label>
        <input name="country" value={form.country} onChange={handleChange} required />
        <label>Saison</label>
        <input name="season" value={form.season} onChange={handleChange} required />
        <label>Année</label>
        <input type="number" name="year" value={form.year} onChange={handleChange} required />
        <label>Statut</label>
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="active">active</option>
          <option value="suspendu">suspendu</option>
        </select>
        <button className="btn btn-primary" type="submit">{isEdit ? "Enregistrer" : "Ajouter"}</button>
      </form>
    </div>
  );
}
