import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">ArtMap</Link>
      </div>
      <div className="navbar-links">
        <Link to="/genres">Genres</Link>
        <Link to="/artist">Artists</Link>
      </div>
    </nav>
  );
}

export default NavBar;
