import { NavLink } from "react-router-dom";
import Avatar from "../Avatar";
import Logo from "../Logo";

export type Role = "admin" | "doctor" | "patient";

interface SidebarContentProps {
  role: Role;
  onNavigate?: () => void;
  showBrand?: boolean;
}

export const SidebarContent = ({ role, onNavigate, showBrand = true }: SidebarContentProps) => (
  <>
    {showBrand && <Logo />}

    {role === "admin" && (
      <>
        <div className="side-label">Admin Console</div>
        <nav>
          <NavLink to="/admin" end className="side-link" onClick={onNavigate}>
            <i className="bi bi-speedometer2" />Dashboard
          </NavLink>
          <NavLink to="/admin/doctors" className="side-link" onClick={onNavigate}>
            <i className="bi bi-person-badge" />Manage Doctors
          </NavLink>
          <NavLink to="/admin/departments" className="side-link" onClick={onNavigate}>
            <i className="bi bi-building" />Departments
          </NavLink>
          <NavLink to="/admin/users" className="side-link" onClick={onNavigate}>
            <i className="bi bi-people" />Manage Users
          </NavLink>
          <NavLink to="/admin/appointments" className="side-link" onClick={onNavigate}>
            <i className="bi bi-calendar2-check" />All Appointments
          </NavLink>
        </nav>
        <div className="side-user">
          <Avatar name="Admin User" size={40} />
          <div style={{ minWidth: 0 }}>
            <div className="fw-semibold small text-truncate">Admin User</div>
            <NavLink to="/login" className="small" style={{ color: "#5eead4" }}>
              <i className="bi bi-box-arrow-right me-1" />Sign out
            </NavLink>
          </div>
        </div>
      </>
    )}
  </>
);

const Sidebar = ({ role }: { role: Role }) => (
  <aside className="dash-sidebar">
    <SidebarContent role={role} />
  </aside>
);

export default Sidebar;