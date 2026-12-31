import { Link } from "react-router-dom";
import Avatar from "./Avatar";

interface DoctorCardProps {
  id: string;
  name: string;
  specialization: string;
  department: string;
  experience: number;
  fee: number;
}

const DoctorCard = ({ id, name, specialization, department, experience, fee }: DoctorCardProps) => (
  <div className="card-soft hover-lift p-4 text-center h-100 d-flex flex-column">
    <div className="mb-3"><Avatar name={name} size={84} /></div>
    <h6 className="mb-1">{name}</h6>
    <p className="text-muted-ms small mb-2">{specialization}</p>
    <div className="mb-3"><span className="status-badge status-confirmed">{department}</span></div>
    <div className="d-flex justify-content-around small mb-3 mt-auto">
      <span><i className="bi bi-award text-primary me-1" />{experience} yrs</span>
      <span><i className="bi bi-cash-coin text-primary me-1" />₹{fee}</span>
    </div>
    <Link to={`/doctors/${id}`} className="btn btn-primary w-100">View profile</Link>
  </div>
);

export default DoctorCard;