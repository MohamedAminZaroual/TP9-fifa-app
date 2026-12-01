import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { register } from "../../redux/actions/authActions";

const emptyForm = {
  nom: "",
  prenom: "",
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError("Les mots de passe ne sont pas identiques");
      return;
    }
    const { confirmPassword, ...user } = form;
    const ok = dispatch(register(user));
    if (ok) {
      navigate("/login");
    } else {
      setError("Ce nom d'utilisateur existe déjà");
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-box" onSubmit={handleSubmit}>
        <h1>Inscription</h1>
        {error && <p className="error">{error}</p>}
        <label>Nom</label>
        <input name="nom" value={form.nom} onChange={handleChange} required />
        <label>Prénom</label>
        <input name="prenom" value={form.prenom} onChange={handleChange} required />
        <label>Nom utilisateur</label>
        <input name="username" value={form.username} onChange={handleChange} required />
        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} required />
        <label>Mot de passe</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} required />
        <label>Confirmation mot de passe</label>
        <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} required />
        <button className="btn btn-primary" type="submit">S'inscrire</button>
        <p>
          <Link to="/login">Déjà inscrit ? Se connecter</Link>
        </p>
      </form>
    </div>
  );
}
