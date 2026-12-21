import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  Building2,
  Users,
  Hash,
  FileText,
  BadgeCheck,
  Pencil,
} from "lucide-react";
import "../styles/DepartmentDetails.css";

const API_URL = "https://employee-management-system-hk84.onrender.com/api";

function DepartmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [department, setDepartment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDepartment = async () => {
      try {
        const response = await axios.get(`${API_URL}/departments/${id}`);
        setDepartment(response.data);
      } catch (err) {
        console.error("Error fetching department:", err);
        setError("Unable to load department details.");
      } finally {
        setLoading(false);
      }
    };

    fetchDepartment();
  }, [id]);

  if (loading) {
    return <div className="department-details-message">Loading department...</div>;
  }

  if (error || !department) {
    return (
      <div className="department-details-message">
        <p>{error || "Department not found."}</p>
        <button onClick={() => navigate("/departments")}>
          Back to Departments
        </button>
      </div>
    );
  }

  return (
    <div className="department-details-page">
      <button
        className="department-details-back"
        onClick={() => navigate("/departments")}
      >
        <ArrowLeft size={18} />
        Back to Departments
      </button>

      <div className="department-details-heading">
        <div>
          <h1>Department Details</h1>
          <p>View department information.</p>
        </div>

        <button
          className="department-details-edit"
          onClick={() => navigate(`/departments/edit/${department.id}`)}
        >
          <Pencil size={16} />
          Edit Department
        </button>
      </div>

      <div className="department-details-card">
        <div className="department-details-profile">
          <div className="department-details-avatar">
            <Building2 size={30} />
          </div>

          <div>
            <h2>{department.departmentName}</h2>
            <p>{department.departmentCode}</p>
          </div>

          <span
            className={`department-details-status ${
              department.status?.toLowerCase() === "active"
                ? "active"
                : "inactive"
            }`}
          >
            {department.status}
          </span>
        </div>

        <div className="department-details-grid">
          <div className="department-detail-item">
            <Hash />
            <div>
              <label>Department Code</label>
              <p>{department.departmentCode}</p>
            </div>
          </div>

          <div className="department-detail-item">
            <Building2 />
            <div>
              <label>Department Name</label>
              <p>{department.departmentName}</p>
            </div>
          </div>

          <div className="department-detail-item">
            <Users />
            <div>
              <label>Total Employees</label>
              <p>{department.employeeCount ?? 0}</p>
            </div>
          </div>

          <div className="department-detail-item">
            <BadgeCheck />
            <div>
              <label>Status</label>
              <p>{department.status}</p>
            </div>
          </div>

          <div className="department-detail-item full-width">
            <FileText />
            <div>
              <label>Description</label>
              <p>{department.description || "No description available."}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DepartmentDetails;
