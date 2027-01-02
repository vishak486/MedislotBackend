import { useEffect, useState } from "react";
import { Alert, Button, Dropdown, Form, Spinner } from "react-bootstrap";
import PageHeader from "../Components/PageHeader";
import FormModal from "../Components/FormModal";
import ConfirmModal from "../Components/ConfirmModal";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import {
  addDepartment,
  clearSaveError,
  deleteDepartment,
  fetchDepartments,
  updateDepartment,
} from "../redux/slices/DepartmentSlice";
import type { Department } from "../redux/slices/DepartmentSlice";

function ManageDepartments() {
  const dispatch = useAppDispatch();
  const { items, loading, saving, error, saveError } = useAppSelector(
    (state) => state.departments
  );

  // Add / Edit popup
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Department | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  // Delete popup
  const [toDelete, setToDelete] = useState<Department | null>(null);

  // Load the list when the page opens
  useEffect(() => {
    dispatch(fetchDepartments());
  }, [dispatch]);

  const openAdd = () => {
    dispatch(clearSaveError());
    setEditing(null);
    setName("");
    setDescription("");
    setShowForm(true);
  };

  const openEdit = (department: Department) => {
    dispatch(clearSaveError());
    setEditing(department);
    setName(department.name);
    setDescription(department.description);
    setShowForm(true);
  };

  const openDelete = (department: Department) => {
    dispatch(clearSaveError());
    setToDelete(department);
  };

  const handleSave = async () => {
    const form = { name: name.trim(), description: description.trim() };

    const result = editing
      ? await dispatch(updateDepartment({ id: editing.id, form }))
      : await dispatch(addDepartment(form));

    // Close the popup only when the request worked
    if (result.meta.requestStatus === "fulfilled") {
      setShowForm(false);
    }
  };

  const handleDelete = async () => {
    if (!toDelete) return;

    const result = await dispatch(deleteDepartment(toDelete.id));

    if (result.meta.requestStatus === "fulfilled") {
      setToDelete(null);
    }
  };

  return (
    <>
      <PageHeader
        title="Manage Departments"
        subtitle="Create and organise the medical departments of the clinic."
        action={
          <Button variant="primary" onClick={openAdd}>
            <i className="bi bi-plus-lg me-2"></i>
            Add Department
          </Button>
        }
      />

      {loading && (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
        </div>
      )}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && items.length === 0 && (
        <p className="text-muted">No departments yet. Click "Add Department" to create one.</p>
      )}

      <div className="row g-4">
        {items.map((department) => (
          <div className="col-md-6 col-xl-4" key={department.id}>
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className="icon-box">
                    <i className="bi bi-building"></i>
                  </div>
                  <Dropdown align="end">
                    <Dropdown.Toggle
                      variant="light"
                      size="sm"
                      id={"dept-menu-" + department.id}
                    >
                      <i className="bi bi-three-dots-vertical"></i>
                    </Dropdown.Toggle>
                    <Dropdown.Menu>
                      <Dropdown.Item onClick={() => openEdit(department)}>
                        <i className="bi bi-pencil me-2"></i>
                        Edit
                      </Dropdown.Item>
                      <Dropdown.Item
                        className="text-danger"
                        onClick={() => openDelete(department)}
                      >
                        <i className="bi bi-trash me-2"></i>
                        Delete
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
                <h5 className="fw-bold mb-2">{department.name}</h5>
                <p className="text-muted mb-0">{department.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit popup */}
      <FormModal
        show={showForm}
        title={editing ? "Edit Department" : "Add Department"}
        submitLabel={editing ? "Save Changes" : "Add Department"}
        saving={saving}
        error={saveError}
        onHide={() => setShowForm(false)}
        onSubmit={handleSave}
      >
        <Form.Group className="mb-3" controlId="departmentName">
          <Form.Label>Name</Form.Label>
          <Form.Control
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Cardiology"
            required
          />
        </Form.Group>
        <Form.Group controlId="departmentDescription">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short description of the department"
          />
        </Form.Group>
      </FormModal>

      {/* Delete popup */}
      <ConfirmModal
        show={toDelete !== null}
        title="Delete Department"
        message={
          "Delete " +
          (toDelete?.name ?? "") +
          "? A department that still has doctors can't be deleted."
        }
        confirmLabel="Delete"
        loading={saving}
        error={saveError}
        onHide={() => setToDelete(null)}
        onConfirm={handleDelete}
      />
    </>
  );
}

export default ManageDepartments;