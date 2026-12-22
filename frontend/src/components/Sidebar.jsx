import "../styles/Sidebar.css";
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  UserPlus,
  Building2,
  ChartNoAxesCombined,
  Settings,
  X,
  UsersRound
} from "lucide-react";

function Sidebar({ isOpen, onClose }) {
  return (
    <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>

      <div className="sidebar-logo">

        <div className="brand-logo">
          <UsersRound size={28} />
        </div>

        <div className="brand-details">
          <h2>HRManager</h2>
          <span>Employee Management</span>
        </div>

        <button
          className="sidebar-close-button"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <X size={22} />
        </button>

      </div>

      <div className="sidebar-menu">

        <p className="menu-heading">MAIN MENU</p>

        <NavLink to="/" className="nav-link" onClick={onClose}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/employees" className="nav-link" onClick={onClose}>
          <Users size={20} />
          <span>Employee Directory</span>
        </NavLink>

        <NavLink to="/employees/add" className="nav-link" onClick={onClose}>
          <UserPlus size={20} />
          <span>Add Employee</span>
        </NavLink>

        <NavLink to="/departments" className="nav-link" onClick={onClose}>
          <Building2 size={20} />
          <span>Departments</span>
        </NavLink>

        <NavLink to="/reports" className="nav-link" onClick={onClose}>
          <ChartNoAxesCombined size={20} />
          <span>Reports</span>
        </NavLink>

        <p className="menu-heading system-heading">SYSTEM</p>

        <NavLink to="/settings" className="nav-link" onClick={onClose}>
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>

      </div>

      <div className="sidebar-footer">
        <div className="profile-avatar">A</div>

        <div>
          <h4>Administrator</h4>
          <span>HR Admin</span>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;