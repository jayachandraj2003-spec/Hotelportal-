import "./navbar.css";

function Navbar({ search, setSearch }) {
  return (
    <nav className="navbar">
      <h2 className="nav-title">Hotel Portal</h2>
      <div className="search-box">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search brand or product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
    </nav>
  );
}

export default Navbar;