import { Link } from "react-router-dom";

function NavBar() {
  return (
    <header className="nav">
      <div className="nav-left" style={{display:'flex',alignItems:'center',gap:12}}>
        <Link to="/" className="brand">
          Turf<span className="brand-strong">Management</span>
        </Link>
      </div>
      <nav className="nav-right" aria-label="Main navigation">
        <Link to="/">Dashboard</Link>
        <Link to="/bookings">Bookings</Link>
        <Link to="/members">Members</Link>
        <Link to="/payments">Payments</Link>
      </nav>
    </header>
  );
}

export default NavBar;
