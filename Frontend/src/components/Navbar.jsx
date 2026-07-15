import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <h2>Budgeta</h2>
      </div>

      <div className="navbar-profile">
        <span>Welcome, User</span>
      </div>
    </nav>
  );
}

export default Navbar;