import { Button, Form } from "react-bootstrap";
import PageHeader from "../Components/PageHeader";

function Availability() {
  return (
    <>
      <PageHeader
        title="Availability"
        subtitle="Set the days and hours when patients can book you."
        action={
          <Button variant="primary">
            <i className="bi bi-check2 me-2"></i>
            Save Availability
          </Button>
        }
      />

      <div className="row g-4">
        {/* Weekly schedule */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Weekly schedule</h5>

              {/* Monday */}
              <div className="row g-3 align-items-center py-3 border-bottom">
                <div className="col-md-3">
                  <Form.Check type="switch" id="day-mon" label="Monday" defaultChecked />
                </div>
                <div className="col-6 col-md-4">
                  <Form.Control type="time" defaultValue="09:00" />
                </div>
                <div className="col-6 col-md-4">
                  <Form.Control type="time" defaultValue="13:00" />
                </div>
              </div>

              {/* Tuesday */}
              <div className="row g-3 align-items-center py-3 border-bottom">
                <div className="col-md-3">
                  <Form.Check type="switch" id="day-tue" label="Tuesday" defaultChecked />
                </div>
                <div className="col-6 col-md-4">
                  <Form.Control type="time" defaultValue="09:00" />
                </div>
                <div className="col-6 col-md-4">
                  <Form.Control type="time" defaultValue="13:00" />
                </div>
              </div>

              {/* Wednesday */}
              <div className="row g-3 align-items-center py-3 border-bottom">
                <div className="col-md-3">
                  <Form.Check type="switch" id="day-wed" label="Wednesday" defaultChecked />
                </div>
                <div className="col-6 col-md-4">
                  <Form.Control type="time" defaultValue="09:00" />
                </div>
                <div className="col-6 col-md-4">
                  <Form.Control type="time" defaultValue="13:00" />
                </div>
              </div>

              {/* Thursday */}
              <div className="row g-3 align-items-center py-3 border-bottom">
                <div className="col-md-3">
                  <Form.Check type="switch" id="day-thu" label="Thursday" defaultChecked />
                </div>
                <div className="col-6 col-md-4">
                  <Form.Control type="time" defaultValue="09:00" />
                </div>
                <div className="col-6 col-md-4">
                  <Form.Control type="time" defaultValue="13:00" />
                </div>
              </div>

              {/* Friday */}
              <div className="row g-3 align-items-center py-3 border-bottom">
                <div className="col-md-3">
                  <Form.Check type="switch" id="day-fri" label="Friday" defaultChecked />
                </div>
                <div className="col-6 col-md-4">
                  <Form.Control type="time" defaultValue="09:00" />
                </div>
                <div className="col-6 col-md-4">
                  <Form.Control type="time" defaultValue="13:00" />
                </div>
              </div>

              {/* Saturday */}
              <div className="row g-3 align-items-center py-3 border-bottom">
                <div className="col-md-3">
                  <Form.Check type="switch" id="day-sat" label="Saturday" />
                </div>
                <div className="col-6 col-md-4">
                  <Form.Control type="time" disabled />
                </div>
                <div className="col-6 col-md-4">
                  <Form.Control type="time" disabled />
                </div>
              </div>

              {/* Sunday */}
              <div className="row g-3 align-items-center py-3">
                <div className="col-md-3">
                  <Form.Check type="switch" id="day-sun" label="Sunday" />
                </div>
                <div className="col-6 col-md-4">
                  <Form.Control type="time" disabled />
                </div>
                <div className="col-6 col-md-4">
                  <Form.Control type="time" disabled />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slot settings */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Slot settings</h5>
              <Form.Group controlId="slotDuration">
                <Form.Label>Slot duration</Form.Label>
                <Form.Select defaultValue="30">
                  <option value="15">15 minutes</option>
                  <option value="20">20 minutes</option>
                  <option value="30">30 minutes</option>
                  <option value="45">45 minutes</option>
                  <option value="60">60 minutes</option>
                </Form.Select>
                <Form.Text className="text-muted">
                  Your working hours are split into slots of this length.
                </Form.Text>
              </Form.Group>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Availability;