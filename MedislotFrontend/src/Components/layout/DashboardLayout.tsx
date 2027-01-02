import { useEffect, useState } from "react";
import { Dropdown, Offcanvas } from "react-bootstrap";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import Avatar from "../Avatar";
import Logo from "../Logo";
import Sidebar, { SidebarContent } from "./Sidebar";
import type { Role } from "./Sidebar";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { logout } from "../../redux/slices/AuthSlice";

const DashboardLayout = ({ role }: { role: Role }) => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const name = user?.fullName ?? "";

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  // Start every page at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Sidebar role={role} />

      <Offcanvas show={open} onHide={() => setOpen(false)} className="ms-offcanvas">
        <Offcanvas.Header closeButton>
          <Logo />
        </Offcanvas.Header>
        <Offcanvas.Body>
          <SidebarContent role={role} showBrand={false} onNavigate={() => setOpen(false)} />
        </Offcanvas.Body>
      </Offcanvas>

      <div className="dash-main">
        <header className="dash-topbar">
          <button className="icon-btn d-lg-none" onClick={() => setOpen(true)} aria-label="Open menu">
            <i className="bi bi-list fs-4" />
          </button>

          <div className="ms-auto d-flex align-items-center gap-2">
            <Link to="/" className="icon-btn" aria-label="Go to website"><i className="bi bi-house" /></Link>
            <Dropdown align="end">
              <Dropdown.Toggle as="button" className="btn p-0 border-0 bg-transparent d-flex align-items-center gap-2 shadow-none">
                <Avatar name={name} size={42} />
                <span className="d-none d-md-block text-start lh-sm">
                  <span className="d-block fw-semibold small" style={{ color: "var(--ms-navy)" }}>
                    {name}
                  </span>
                  <small className="text-muted-ms text-capitalize">{role}</small>
                </span>
                <i className="bi bi-chevron-down small d-none d-md-block text-muted-ms" />
              </Dropdown.Toggle>
              <Dropdown.Menu>
                {role === "patient" && (
                  <>
                    <Dropdown.Item as={Link} to="/patient/profile">
                      <i className="bi bi-person-circle me-2" />My profile
                    </Dropdown.Item>
                    <Dropdown.Divider />
                  </>
                )}
                <Dropdown.Item as={Link} to="/"><i className="bi bi-globe me-2" />Website</Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item onClick={handleLogout} className="text-danger">
                  <i className="bi bi-box-arrow-right me-2" />Sign out
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </header>

        <main className="dash-content">
          <Outlet />
        </main>
      </div>
    </>
  );
};

export default DashboardLayout;