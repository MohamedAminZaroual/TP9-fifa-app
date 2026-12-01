import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../../redux/actions/authActions";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = dispatch(login(form.username, form.password));
    if (ok) {
      navigate("/");
    } else {
      setError("login ou mot de passe n'est pas valide");
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-box" onSubmit={handleSubmit}>
        <h1>Connexion</h1>
        {error && <p className="error">{error}</p>}
        <label>Nom utilisateur</label>
        <input name="username" value={form.username} onChange={handleChange} required />
        <label>Mot de passe</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} required />
        <button className="btn btn-primary" type="submit">Se connecter</button>
        <p>
          <Link to="/register">Si vous n'êtes pas inscrit, inscrivez-vous maintenant !!!</Link>
        </p>
      </form>
    </div>
  );
}
