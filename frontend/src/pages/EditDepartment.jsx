import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Save } from "lucide-react";
import "../styles/EditDepartment.css";

const API_URL = "https://employee-management-system-hk84.onrender.com/api";

function EditDepartment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    departmentCode: "",
    departmentName: "",
    description: "",
    status: "Active",
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchDepartment = async () => {
      try {
        const response = await axios.get(`${API_URL}/departments/${id}`);
        const department = response.data;

        setFormData({
          departmentCode: department.departmentCode || "",
          departmentName: department.departmentName || "",
          description: department.description || "",
          status: department.status || "Active",
        });
      } catch (err) {
        console.error("Error loading department:", err);
        setError("Unable to load department details.");
      } finally {
        setLoading(false);
      }
    };

    fetchDepartment();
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
      await axios.put(`${API_URL}/departments/${id}`, formData);

      setSuccess("Department updated successfully!");

      setTimeout(() => {
        navigate("/departments");
      }, 1200);
    } catch (err) {
      console.error("Error updating department:", err);

      setError(
        err.response?.data?.message ||
        "Unable to update department. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="edit-department-message">Loading department...</div>;
  }

  if (error && !formData.departmentCode) {
    return (
      <div className="edit-department-message">
        <p>{error}</p>
        <button onClick={() => navigate("/departments")}>
          Back to Departments
        </button>
      </div>
    );
  }

  return (
    <div className="edit-department-page">
      <div className="edit-department-heading">
        <button
          className="edit-department-back"
          onClick={() => navigate("/departments")}
        >
          <ArrowLeft size={18} />
          Back to Departments
        </button>

        <h1>Edit Department</h1>
        <p>Update department information.</p>
      </div>

      <form className="edit-department-form" onSubmit={handleSubmit}>
        <h3>Department Information</h3>

        <div className="edit-department-grid">
          <div className="edit-department-group">
            <label>Department Code *</label>
            <input
              name="departmentCode"
              value={formData.departmentCode}
              onChange={handleChange}
              maxLength="20"
              required
            />
          </div>

          <div className="edit-department-group">
            <label>Department Name *</label>
            <input
              name="departmentName"
              value={formData.departmentName}
              onChange={handleChange}
              maxLength="100"
              required
            />
          </div>

          <div className="edit-department-group full-width">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              maxLength="255"
              rows="4"
            />
          </div>

          <div className="edit-department-group">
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

        <div className="edit-department-actions">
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
            {submitting ? "Updating..." : "Update Department"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditDepartment;
