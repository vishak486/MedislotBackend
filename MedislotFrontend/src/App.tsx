import './App.css'
import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

import PublicLayout from "./Components/layout/PublicLayout";
import DashboardLayout from "./Components/layout/DashboardLayout";

/* Public pages */
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import DoctorDetails from "./Pages/DoctorDetails";
import Doctors from "./Pages/Doctors";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import NotFound from "./Pages/NotFound";
import Register from "./Pages/Register";

import ProtectedRoute from "./Components/ProtectedRoute";

const ForgotPassword = lazy(() => import("./Pages/ForgotPassword"));
const ResetPassword = lazy(() => import("./Pages/ResetPassword"));
const AdminDashboard = lazy(() => import("./Admin/AdminDashboard"));
const ManageDoctors = lazy(() => import("./Admin/ManageDoctors"));
const ManageDepartments = lazy(() => import("./Admin/ManageDepartments"));
const ManageUsers = lazy(() => import("./Admin/ManageUsers"));
const AllAppointments = lazy(() => import("./Admin/AllAppointments"));
const PatientDashboard = lazy(() => import("./Patient/PatientDashboard"));
const BookAppointment = lazy(() => import("./Patient/BookAppointment"));
const MyAppointments = lazy(() => import("./Patient/MyAppointments"));
const MyPrescriptions = lazy(() => import("./Patient/MyPrescriptions"));
const PatientProfile = lazy(() => import("./Patient/PatientProfile"));
const DoctorDashboard = lazy(() => import("./Doctor/DoctorDashboard"));
const DoctorAppointments = lazy(() => import("./Doctor/DoctorAppointments"));
const Availability = lazy(() => import("./Doctor/Availability"));
const Leaves = lazy(() => import("./Doctor/Leaves"));
const MyPatients = lazy(() => import("./Doctor/MyPatients"));
const PatientHistory = lazy(() => import("./Doctor/PatientHistory"));
const WritePrescription = lazy(() => import("./Doctor/WritePrescription"));

const Loader = () => (
  <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "50vh" }}>
    <div className="spinner-border text-primary" role="status" />
  </div>
);

function App() {

  return (
    <>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/doctors/:id" element={<DoctorDetails />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          <Route element={<ProtectedRoute role="Admin" />}>
            <Route path="/admin" element={<DashboardLayout role="admin" />}>
              <Route index element={<AdminDashboard />} />
              <Route path="doctors" element={<ManageDoctors />} />
              <Route path="departments" element={<ManageDepartments />} />
              <Route path="users" element={<ManageUsers />} />
              <Route path="appointments" element={<AllAppointments />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute role="Patient" />}>
            <Route path="/patient" element={<DashboardLayout role="patient" />}>
              <Route index element={<PatientDashboard />} />
              <Route path="book" element={<BookAppointment />} />
              <Route path="appointments" element={<MyAppointments />} />
              <Route path="prescriptions" element={<MyPrescriptions />} />
              <Route path="profile" element={<PatientProfile />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute role="Doctor" />}>
            <Route path="/doctor" element={<DashboardLayout role="doctor" />}>
              <Route index element={<DoctorDashboard />} />
              <Route path="appointments" element={<DoctorAppointments />} />
              <Route path="availability" element={<Availability />} />
              <Route path="leaves" element={<Leaves />} />
              <Route path="patients" element={<MyPatients />} />
              <Route path="patients/:patientId" element={<PatientHistory />} />
              <Route path="prescription/:appointmentId" element={<WritePrescription />} />
            </Route>
          </Route>

        </Routes>
      </Suspense>
    </>
  )
}

export default App
