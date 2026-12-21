
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Save } from "lucide-react";
import "../styles/EditEmployee.css";

const API_URL = "https://employee-management-system-hk84.onrender.com/api";

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    employeeCode: "",
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    joiningDate: "",
    designation: "",
    employmentType: "Full-Time",
    status: "Active",
    departmentId: "",
  });

  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [employeeResponse, departmentResponse] = await Promise.all([
          axios.get(`${API_URL}/employees/${id}`),
          axios.get(`${API_URL}/departments`),
        ]);

        const employee = employeeResponse.data;

        setFormData({
          employeeCode: employee.employeeCode || "",
          fullName: employee.fullName || "",
          email: employee.email || "",
          phone: employee.phone || "",
          dateOfBirth: employee.dateOfBirth || "",
          joiningDate: employee.joiningDate || "",
          designation: employee.designation || "",
          employmentType: employee.employmentType || "Full-Time",
          status: employee.status || "Active",
          departmentId: String(employee.departmentId || ""),
        });

        setDepartments(departmentResponse.data);
      } catch (err) {
        console.error("Error loading employee:", err);
        setError("Unable to load employee details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      const payload = {
        ...formData,
        departmentId: Number(formData.departmentId),
      };

      await axios.put(`${API_URL}/employees/${id}`, payload);

      setSuccess("Employee updated successfully!");

      setTimeout(() => {
        navigate("/employees");
      }, 1200);
    } catch (err) {
      console.error("Error updating employee:", err);

      if (err.response?.data?.errors) {
        const errors = err.response.data.errors;
        setError(
          Object.entries(errors)
            .map(([field, message]) => `${field}: ${message}`)
            .join(", ")
        );
      } else {
        setError(
          err.response?.data?.message ||
          "Unable to update employee. Please try again."
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="edit-loading">Loading employee details...</div>;
  }

  if (error && !formData.employeeCode) {
    return (
      <div className="edit-loading">
        <p>{error}</p>
        <button onClick={() => navigate("/employees")}>
          Back to Employees
        </button>
      </div>
    );
  }

  return (
    <div className="edit-employee-page">
      <div className="edit-page-heading">
        <button
          className="edit-back-button"
          onClick={() => navigate("/employees")}
        >
          <ArrowLeft size={18} />
          Back to Employees
        </button>

        <h1>Edit Employee</h1>
        <p>Update the employee's information.</p>
      </div>

      <form className="edit-employee-form" onSubmit={handleSubmit}>
        <h3>Personal Information</h3>

        <div className="edit-form-grid">
          <div className="edit-form-group">
            <label>Employee Code *</label>
            <input
              type="text"
              name="employeeCode"
              value={formData.employeeCode}
              onChange={handleChange}
              required
              maxLength="20"
            />
          </div>

          <div className="edit-form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              maxLength="100"
            />
          </div>

          <div className="edit-form-group">
            <label>Email Address *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="edit-form-group">
            <label>Phone Number *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              pattern="[0-9]{10}"
              maxLength="10"
              required
            />
          </div>

          <div className="edit-form-group">
            <label>Date of Birth *</label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              required
            />
          </div>

          <div className="edit-form-group">
            <label>Joining Date *</label>
            <input
              type="date"
              name="joiningDate"
              value={formData.joiningDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <h3>Employment Information</h3>

        <div className="edit-form-grid">
          <div className="edit-form-group">
            <label>Department *</label>
            <select
              name="departmentId"
              value={formData.departmentId}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>

              {departments.map((department) => (
                <option key={department.id} value={department.id}>
                  {department.departmentName}
                </option>
              ))}
            </select>
          </div>

          <div className="edit-form-group">
            <label>Designation *</label>
            <input
              type="text"
              name="designation"
              value={formData.designation}
              onChange={handleChange}
              required
              maxLength="100"
            />
          </div>

          <div className="edit-form-group">
            <label>Employment Type *</label>
            <select
              name="employmentType"
              value={formData.employmentType}
              onChange={handleChange}
              required
            >
              <option value="Full-Time">Full-Time</option>
              <option value="Part-Time">Part-Time</option>
              <option value="Contract">Contract</option>
              <option value="Intern">Intern</option>
            </select>
          </div>

          <div className="edit-form-group">
            <label>Status *</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        {error && <div className="edit-error">{error}</div>}
        {success && <div className="edit-success">{success}</div>}

        <div className="edit-form-actions">
          <button
            type="button"
            className="edit-cancel-button"
            onClick={() => navigate("/employees")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="edit-submit-button"
            disabled={submitting}
          >
            <Save size={17} />
            {submitting ? "Updating..." : "Update Employee"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditEmployee;
