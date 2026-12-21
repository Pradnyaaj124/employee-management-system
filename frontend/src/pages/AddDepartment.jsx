import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Building2, Save } from "lucide-react";
import "../styles/AddDepartment.css";

const API_URL = "https://employee-management-system-hk84.onrender.com/api";

function AddDepartment() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    departmentCode: "",
    departmentName: "",
    description: "",
    status: "Active",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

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
      await axios.post(`${API_URL}/departments`, formData);

      setSuccess("Department added successfully!");

      setTimeout(() => {
        navigate("/departments");
      }, 1200);
    } catch (err) {
      console.error("Error adding department:", err);

      setError(
        err.response?.data?.message ||
        "Unable to add department. Please check the details."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="add-department-page">
      <div className="add-department-heading">
        <button
          className="department-back-button"
          onClick={() => navigate("/departments")}
        >
          <ArrowLeft size={18} />
          Back to Departments
        </button>

        <h1>Add New Department</h1>
        <p>Create a new department in your organization.</p>
      </div>

      <form className="add-department-form" onSubmit={handleSubmit}>
        <div className="department-form-title">
          <Building2 size={21} />
          <h3>Department Information</h3>
        </div>

        <div className="department-form-grid">
          <div className="department-form-group">
            <label>Department Code *</label>
            <input
              type="text"
              name="departmentCode"
              placeholder="Example: DEPT004"
              value={formData.departmentCode}
              onChange={handleChange}
              maxLength="20"
              required
            />
          </div>

          <div className="department-form-group">
            <label>Department Name *</label>
            <input
              type="text"
              name="departmentName"
              placeholder="Enter department name"
              value={formData.departmentName}
              onChange={handleChange}
              maxLength="100"
              required
            />
          </div>

          <div className="department-form-group full-width">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Enter department description"
              value={formData.description}
              onChange={handleChange}
              maxLength="255"
              rows="4"
            />
          </div>

          <div className="department-form-group">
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

        {error && <div className="department-form-error">{error}</div>}
        {success && <div className="department-form-success">{success}</div>}

        <div className="department-form-actions">
          <button
            type="button"
            className="department-cancel-button"
            onClick={() => navigate("/departments")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="department-submit-button"
            disabled={submitting}
          >
            <Save size={17} />
            {submitting ? "Saving..." : "Save Department"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddDepartment;
