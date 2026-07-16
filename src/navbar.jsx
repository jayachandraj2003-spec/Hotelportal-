import { NavLink } from "react-router-dom";
import "./navbar.css";

function Navbar({ search, setSearch }) {
  return (
    <nav className="navbar">
      <h2 className="nav-title">ShopPortal</h2>

      <div className="nav-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          About
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Contact
        </NavLink>
      </div>

      {setSearch && (
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search brand or product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      )}
    </nav>
  );
}

export default Navbar;
