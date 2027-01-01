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
          <Avatar name="Admin" size={40} />
          <div style={{ minWidth: 0 }}>
            <div className="fw-semibold small text-truncate">Admin</div>
            <NavLink to="/login" className="small" style={{ color: "#5eead4" }}>
              <i className="bi bi-box-arrow-right me-1" />Sign out
            </NavLink>
          </div>
        </div>
      </>
    )}

    {role === "patient" && (
      <>
        <div className="side-label">Patient Portal</div>
        <nav>
          <NavLink to="/patient" end className="side-link" onClick={onNavigate}>
            <i className="bi bi-speedometer2" />Dashboard
          </NavLink>
          <NavLink to="/patient/book" className="side-link" onClick={onNavigate}>
            <i className="bi bi-calendar-plus" />Book Appointment
          </NavLink>
          <NavLink to="/patient/appointments" className="side-link" onClick={onNavigate}>
            <i className="bi bi-calendar2-check" />My Appointments
          </NavLink>
          <NavLink to="/patient/prescriptions" className="side-link" onClick={onNavigate}>
            <i className="bi bi-file-earmark-medical" />My Prescriptions
          </NavLink>
          <NavLink to="/patient/profile" className="side-link" onClick={onNavigate}>
            <i className="bi bi-person-circle" />My Profile
          </NavLink>
        </nav>
        <div className="side-user">
          <Avatar name="Patient" size={40} />
          <div style={{ minWidth: 0 }}>
            <div className="fw-semibold small text-truncate">Patient</div>
            <NavLink to="/login" className="small" style={{ color: "#5eead4" }}>
              <i className="bi bi-box-arrow-right me-1" />Sign out
            </NavLink>
          </div>
        </div>
      </>
    )}

    {role === "doctor" && (
      <>
        <div className="side-label">Doctor Panel</div>
        <nav>
          <NavLink to="/doctor" end className="side-link" onClick={onNavigate}>
            <i className="bi bi-speedometer2" />Dashboard
          </NavLink>
          <NavLink to="/doctor/appointments" className="side-link" onClick={onNavigate}>
            <i className="bi bi-calendar2-check" />Appointments
          </NavLink>
          <NavLink to="/doctor/availability" className="side-link" onClick={onNavigate}>
            <i className="bi bi-clock" />Availability
          </NavLink>
          <NavLink to="/doctor/leaves" className="side-link" onClick={onNavigate}>
            <i className="bi bi-calendar-x" />Leaves
          </NavLink>
          <NavLink to="/doctor/patients" className="side-link" onClick={onNavigate}>
            <i className="bi bi-people" />My Patients
          </NavLink>
        </nav>
        <div className="side-user">
          <Avatar name="Doctor" size={40} />
          <div style={{ minWidth: 0 }}>
            <div className="fw-semibold small text-truncate">Doctor</div>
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