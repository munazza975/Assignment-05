import { useState } from "react";
import { FaUserCircle, FaBars, FaTimes } from "react-icons/fa";
import "./Navbar.css";


const menuItems = ["About Us", "Vehicles", "Technology", "Experience", "MMC Care"];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <span className="navbar-brand">BYD</span>

      <ul className={`navbar-menu ${menuOpen ? "open" : ""}`}>
        {menuItems.map((item) => (
          <li key={item}>
            <a href="#" onClick={() => setMenuOpen(false)}>{item}</a>
          </li>
        ))}
      </ul>

      <div className="navbar-right">
        <FaUserCircle className="navbar-user-icon" />
        <span className="navbar-dealership">DEALERSHIP APPLICATION</span>
      </div>

      <button className="navbar-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>
    </nav>
  );
};

export default Navbar;
