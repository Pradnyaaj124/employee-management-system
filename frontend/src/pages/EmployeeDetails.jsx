
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Calendar,
  Building2,
  BriefcaseBusiness,
  BadgeCheck,
  Hash,
  Pencil,
} from "lucide-react";
import "../styles/EmployeeDetails.css";

const API_URL = "https://employee-management-system-hk84.onrender.com/api";

function EmployeeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await axios.get(`${API_URL}/employees/${id}`);
        setEmployee(response.data);
      } catch (error) {
        console.error("Error fetching employee:", error);
        setError(
          error.response?.data?.message ||
          "Unable to load employee details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id]);

  if (loading) {
    return <div className="employee-details-message">Loading employee details...</div>;
  }

  if (error || !employee) {
    return (
      <div className="employee-details-message error-message">
        <p>{error || "Employee not found."}</p>
        <button onClick={() => navigate("/employees")}>
          Back to Employees
        </button>
      </div>
    );
  }

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="employee-details-page">
      <div className="details-page-heading">
        <button
          className="details-back-button"
          onClick={() => navigate("/employees")}
        >
          <ArrowLeft size={18} />
          Back to Employees
        </button>

        <div className="details-title-row">
          <div>
            <h1>Employee Profile</h1>
            <p>View complete employee information.</p>
          </div>

          <button
            className="details-edit-button"
            onClick={() => navigate(`/employees/edit/${employee.id}`)}
          >
            <Pencil size={16} />
            Edit Employee
          </button>
        </div>
      </div>

      <div className="employee-profile-card">
        <div className="employee-profile-header">
          <div className="employee-profile-avatar">
            {employee.fullName?.charAt(0).toUpperCase()}
          </div>

          <div className="employee-profile-heading">
            <h2>{employee.fullName}</h2>
            <p>{employee.designation}</p>
            <span className="employee-code-label">
              {employee.employeeCode}
            </span>
          </div>

          <span
            className={`profile-status ${
              employee.status?.toLowerCase() === "active"
                ? "status-active"
                : "status-inactive"
            }`}
          >
            {employee.status}
          </span>
        </div>

        <div className="profile-section">
          <h3>Personal Information</h3>

          <div className="profile-grid">
            <div className="profile-field">
              <User />
              <div>
                <label>Full Name</label>
                <p>{employee.fullName}</p>
              </div>
            </div>

            <div className="profile-field">
              <Mail />
              <div>
                <label>Email Address</label>
                <p>{employee.email}</p>
              </div>
            </div>

            <div className="profile-field">
              <Phone />
              <div>
                <label>Phone Number</label>
                <p>{employee.phone || "Not available"}</p>
              </div>
            </div>

            <div className="profile-field">
              <Calendar />
              <div>
                <label>Date of Birth</label>
                <p>{formatDate(employee.dateOfBirth)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h3>Employment Information</h3>

          <div className="profile-grid">
            <div className="profile-field">
              <Hash />
              <div>
                <label>Employee Code</label>
                <p>{employee.employeeCode}</p>
              </div>
            </div>

            <div className="profile-field">
              <Building2 />
              <div>
                <label>Department</label>
                <p>{employee.departmentName}</p>
              </div>
            </div>

            <div className="profile-field">
              <BriefcaseBusiness />
              <div>
                <label>Designation</label>
                <p>{employee.designation}</p>
              </div>
            </div>

            <div className="profile-field">
              <BadgeCheck />
              <div>
                <label>Employment Type</label>
                <p>{employee.employmentType}</p>
              </div>
            </div>

            <div className="profile-field">
              <Calendar />
              <div>
                <label>Joining Date</label>
                <p>{formatDate(employee.joiningDate)}</p>
              </div>
            </div>

            <div className="profile-field">
              <BadgeCheck />
              <div>
                <label>Employment Status</label>
                <p>{employee.status}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeeDetails;
