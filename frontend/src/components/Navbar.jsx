import { Settings, Menu, UsersRound } from "lucide-react";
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

        <div className="navbar-brand">

          <div className="navbar-brand-icon">
            <UsersRound size={25} />
          </div>

          <div className="navbar-brand-text">
            <h3>HRManager</h3>
            <span>Employee Management System</span>
          </div>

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