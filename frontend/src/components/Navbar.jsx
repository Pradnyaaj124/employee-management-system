
import { Settings, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar({ onMenuClick }) {
  const navigate = useNavigate();

  return (
    <header className="navbar">

      <div className="navbar-left">
        <button
          className="mobile-menu-button"
          onClick={onMenuClick}
          aria-label="Toggle navigation menu"
        >
          <Menu size={24} />
        </button>

        <div className="navbar-brand-text">
          <h3>Workforce Management</h3>
          <span>Employee Administration Portal</span>
        </div>
      </div>

      <div className="navbar-right">
        <button
          className="navbar-icon"
          onClick={() => navigate("/settings")}
          title="Settings"
        >
          <Settings size={21} />
        </button>

        <div className="navbar-profile">
          <div className="navbar-avatar">A</div>

          <div className="navbar-profile-info">
            <h4>Administrator</h4>
            <span>HR Admin</span>
          </div>
        </div>
      </div>

    </header>
  );
}

export default Navbar;
