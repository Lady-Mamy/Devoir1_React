import { Link, NavLink } from "react-router-dom";
const style = ({ isActive }) =>
  "nav-link " + (isActive ? "text-warning fw-bold" : "text-secondary");

function Navbar({ nombreFavoris }) {
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          CINÉ<span className="text-warning">+</span>
        </Link>
        <div className="d-flex gap-3">
          <NavLink className={style} to="/">Accueil</NavLink>
          <NavLink className={style} to="/films">Films</NavLink>
          <NavLink className={style} to="/ajouter">Ajouter</NavLink>
          <NavLink className={style} to="/favoris">
            Favoris <span className="badge bg-warning text-dark">{nombreFavoris}</span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
