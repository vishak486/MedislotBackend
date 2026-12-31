import './App.css'

import { Suspense } from "react";
import { Route, Routes } from "react-router-dom";

/* Public pages */
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import DoctorDetails from "./Pages/DoctorDetails";
import Doctors from "./Pages/Doctors";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import NotFound from "./Pages/NotFound";
import Register from "./Pages/Register";

import PublicLayout from "./Components/layout/PublicLayout";
import ResetPassword from './Pages/ResetPassword';
import ForgotPassword from './Pages/ForgotPassword';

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
      </Routes>
    </Suspense>
    </>
  )
}

export default App
