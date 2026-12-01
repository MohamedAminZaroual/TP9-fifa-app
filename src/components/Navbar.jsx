import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaFutbol, FaSignOutAlt } from "react-icons/fa";
import { logout } from "../redux/actions/authActions";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="brand">
          <FaFutbol /> FIFA App
        </Link>
        <NavLink to="/about">À propos</NavLink>
        <NavLink to="/leagues">Championnats</NavLink>
        <NavLink to="/clubs">Clubs</NavLink>
        <NavLink to="/matchs">Matchs</NavLink>
        <NavLink to="/players">Joueurs</NavLink>
      </div>
      <div className="nav-right">
        {user && <span className="nav-user">{user.prenom} {user.nom}</span>}
        <button className="btn btn-danger" onClick={handleLogout}>
          <FaSignOutAlt /> Déconnexion
        </button>
      </div>
    </nav>
  );
}
