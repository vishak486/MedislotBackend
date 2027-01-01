import { Button, Dropdown } from "react-bootstrap";
import PageHeader from "../Components/PageHeader";

function ManageDepartments() {
  return (
    <>
      <PageHeader
        title="Manage Departments"
        subtitle="Create and organise the medical departments of the clinic."
        action={
          <Button variant="primary">
            <i className="bi bi-plus-lg me-2"></i>
            Add Department
          </Button>
        }
      />

      <div className="row g-4">
        {/* Card 1 */}
        <div className="col-md-6 col-xl-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div className="icon-box">
                  <i className="bi bi-heart-pulse"></i>
                </div>
                <Dropdown align="end">
                  <Dropdown.Toggle variant="light" size="sm" id="dept-menu-1">
                    <i className="bi bi-three-dots-vertical"></i>
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item>
                      <i className="bi bi-pencil me-2"></i>
                      Edit
                    </Dropdown.Item>
                    <Dropdown.Item className="text-danger">
                      <i className="bi bi-trash me-2"></i>
                      Delete
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
              <h5 className="fw-bold mb-2">Cardiology</h5>
              <p className="text-muted mb-0">
                Heart and blood vessel care, including checkups, ECG and follow-up treatment.
              </p>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-6 col-xl-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div className="icon-box">
                  <i className="bi bi-bandaid"></i>
                </div>
                <Dropdown align="end">
                  <Dropdown.Toggle variant="light" size="sm" id="dept-menu-2">
                    <i className="bi bi-three-dots-vertical"></i>
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item>
                      <i className="bi bi-pencil me-2"></i>
                      Edit
                    </Dropdown.Item>
                    <Dropdown.Item className="text-danger">
                      <i className="bi bi-trash me-2"></i>
                      Delete
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
              <h5 className="fw-bold mb-2">Dermatology</h5>
              <p className="text-muted mb-0">
                Skin, hair and nail conditions, with both medical and cosmetic care.
              </p>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-6 col-xl-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div className="icon-box">
                  <i className="bi bi-activity"></i>
                </div>
                <Dropdown align="end">
                  <Dropdown.Toggle variant="light" size="sm" id="dept-menu-3">
                    <i className="bi bi-three-dots-vertical"></i>
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item>
                      <i className="bi bi-pencil me-2"></i>
                      Edit
                    </Dropdown.Item>
                    <Dropdown.Item className="text-danger">
                      <i className="bi bi-trash me-2"></i>
                      Delete
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
              <h5 className="fw-bold mb-2">Neurology</h5>
              <p className="text-muted mb-0">
                Diagnosis and treatment of brain, spine and nervous system disorders.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ManageDepartments;