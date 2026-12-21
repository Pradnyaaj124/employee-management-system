import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, UserPlus } from "lucide-react";

import "../styles/AddEmployee.css";

function AddEmployee() {

  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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
    departmentId: ""
  });

  // Fetch departments for the dropdown
  useEffect(() => {

    const fetchDepartments = async () => {
      try {
        const response = await axios.get(
          "https://employee-management-system-hk84.onrender.com/api/departments"
        );

        setDepartments(response.data);

      } catch (err) {
        console.error("Department API error:", err);
        setError("Unable to load departments.");
      }
    };

    fetchDepartments();

  }, []);

  // Handle input changes
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));

  };

  // Submit employee details
  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");
    setSuccess("");

    try {

      setLoading(true);

      const payload = {
        ...formData,
        departmentId: Number(formData.departmentId)
      };

      await axios.post(
        "https://employee-management-system-hk84.onrender.com/api/employees",
        payload
      );

      setSuccess("Employee added successfully!");

      setTimeout(() => {
        navigate("/employees");
      }, 1200);

    } catch (err) {

      console.error("Add employee error:", err);

      const responseData = err.response?.data;

      if (responseData?.errors) {
        setError(
          Object.values(responseData.errors).join(", ")
        );
      } else {
        setError(
          responseData?.message || "Unable to add employee."
        );
      }

    } finally {
      setLoading(false);
    }

  };

  return (
    <div className="add-employee-page">

      {/* Heading */}
      <div className="add-page-heading">

        <div>
          <button
            className="back-button"
            onClick={() => navigate("/employees")}
          >
            <ArrowLeft size={17} />
            Back to Employees
          </button>

          <h1>Add New Employee</h1>
          <p>Enter employee information to create a new record.</p>
        </div>

      </div>

      {/* Form */}
      <form
        className="employee-form"
        onSubmit={handleSubmit}
      >

        <div className="form-section-heading">
          <UserPlus size={21} />
          <h3>Employee Information</h3>
        </div>

        <div className="form-grid">

          <div className="form-group">
            <label>Employee Code *</label>
            <input
              type="text"
              name="employeeCode"
              value={formData.employeeCode}
              onChange={handleChange}
              placeholder="Example: EMP003"
              maxLength="20"
              required
            />
          </div>

          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter full name"
              maxLength="100"
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="10-digit phone number"
              pattern="[0-9]{10}"
              maxLength="10"
              required
            />
          </div>

          <div className="form-group">
            <label>Date of Birth *</label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Joining Date *</label>
            <input
              type="date"
              name="joiningDate"
              value={formData.joiningDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Department *</label>
            <select
              name="departmentId"
              value={formData.departmentId}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>

              {departments.map((department) => (
                <option
                  key={department.id}
                  value={department.id}
                >
                  {department.departmentName}
                </option>
              ))}

            </select>
          </div>

          <div className="form-group">
            <label>Designation *</label>
            <input
              type="text"
              name="designation"
              value={formData.designation}
              onChange={handleChange}
              placeholder="Example: Software Developer"
              required
            />
          </div>

          <div className="form-group">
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
              <option value="Internship">Internship</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          <div className="form-group">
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

        {/* Messages */}
        {error && (
          <div className="form-error">
            {error}
          </div>
        )}

        {success && (
          <div className="form-success">
            {success}
          </div>
        )}

        {/* Form Actions */}
        <div className="form-actions">

          <button
            type="button"
            className="cancel-button"
            onClick={() => navigate("/employees")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="submit-button"
            disabled={loading}
          >
            <UserPlus size={17} />
            {loading ? "Saving..." : "Save Employee"}
          </button>

        </div>

      </form>

    </div>
  );
}

export default AddEmployee;
