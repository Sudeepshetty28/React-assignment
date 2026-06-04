import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Elementum</div>

      <ul className="nav-links">
        <li className="active">Service</li>
        <li>Contact</li>
        <li>FAQs</li>
      </ul>

      <div className="menu">
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}

export default Navbar;