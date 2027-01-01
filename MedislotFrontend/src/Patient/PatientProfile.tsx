import { Button, Form } from "react-bootstrap";
import PageHeader from "../Components/PageHeader";
import Avatar from "../Components/Avatar";

function PatientProfile() {
  return (
    <>
      <PageHeader
        title="My Profile"
        subtitle="View and update your personal details."
      />

      <div className="row g-4">
        {/* Summary */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center">
              <div className="d-flex justify-content-center mb-3">
                <Avatar name="Patient" size={96} />
              </div>
              <h5 className="fw-bold mb-1">Full Name</h5>
              <small className="text-muted d-block mb-3">name@example.com</small>
              <span className="badge bg-info text-dark">Patient</span>
            </div>
          </div>
        </div>

        {/* Forms */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Personal details</h5>
              <Form>
                <div className="row g-3">
                  <div className="col-md-6">
                    <Form.Group controlId="profileName">
                      <Form.Label>Full name</Form.Label>
                      <Form.Control type="text" placeholder="Full name" />
                    </Form.Group>
                  </div>
                  <div className="col-md-6">
                    <Form.Group controlId="profilePhone">
                      <Form.Label>Phone</Form.Label>
                      <Form.Control type="tel" placeholder="+91 98765 43210" />
                    </Form.Group>
                  </div>
                  <div className="col-12">
                    <Form.Group controlId="profileEmail">
                      <Form.Label>Email</Form.Label>
                      <Form.Control type="email" placeholder="name@example.com" disabled />
                      <Form.Text className="text-muted">
                        Email can't be changed.
                      </Form.Text>
                    </Form.Group>
                  </div>
                </div>

                <div className="mt-4">
                  <Button variant="primary">
                    <i className="bi bi-check2 me-2"></i>
                    Save Changes
                  </Button>
                </div>
              </Form>
            </div>
          </div>

          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Change password</h5>
              <Form>
                <div className="row g-3">
                  <div className="col-12">
                    <Form.Group controlId="currentPassword">
                      <Form.Label>Current password</Form.Label>
                      <Form.Control type="password" />
                    </Form.Group>
                  </div>
                  <div className="col-md-6">
                    <Form.Group controlId="newPassword">
                      <Form.Label>New password</Form.Label>
                      <Form.Control type="password" />
                    </Form.Group>
                  </div>
                  <div className="col-md-6">
                    <Form.Group controlId="confirmPassword">
                      <Form.Label>Confirm new password</Form.Label>
                      <Form.Control type="password" />
                    </Form.Group>
                  </div>
                </div>

                <div className="mt-4">
                  <Button variant="outline-primary">
                    <i className="bi bi-key me-2"></i>
                    Update Password
                  </Button>
                </div>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PatientProfile;