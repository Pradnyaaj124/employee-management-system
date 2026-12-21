import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  X,
  Building2,
  Users,
} from "lucide-react";
import "../styles/Departments.css";

const API_URL = "https://employee-management-system-hk84.onrender.com/api";

function Departments() {
  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch departments from backend
  const fetchDepartments = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(`${API_URL}/departments`);
      setDepartments(response.data);
    } catch (err) {
      console.error("Error fetching departments:", err);
      setError("Unable to load departments. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDepartments();
  }, [fetchDepartments]);

  // Search by department name or code
  const filteredDepartments = departments.filter((department) => {
    const keyword = searchTerm.toLowerCase().trim();

    return (
      department.departmentName?.toLowerCase().includes(keyword) ||
      department.departmentCode?.toLowerCase().includes(keyword)
    );
  });

  // Calculate total employees
  const totalEmployees = departments.reduce(
    (total, department) =>
      total + (Number(department.employeeCount) || 0),
    0
  );

  // Delete department
  const handleDelete = async (id, departmentName) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${departmentName}?`
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/departments/${id}`);

      alert("Department deleted successfully!");

      fetchDepartments();
    } catch (err) {
      console.error("Error deleting department:", err);

      alert(
        err.response?.data?.message ||
        "Unable to delete department. It may have employees assigned."
      );
    }
  };

  return (
    <div className="departments-page">

      {/* Page Heading */}
      <div className="departments-page-heading">
        <div>
          <h1>Department Management</h1>
          <p>Manage departments and view their employee distribution.</p>
        </div>

        <button
          className="add-department-button"
          onClick={() => navigate("/departments/add")}
        >
          <Plus size={18} />
          Add Department
        </button>
      </div>

      {/* Summary Cards */}
      <div className="department-summary-grid">

        <div className="department-summary-card">
          <div className="department-summary-icon">
            <Building2 size={22} />
          </div>

          <div>
            <p>Total Departments</p>
            <h2>{departments.length}</h2>
          </div>
        </div>

        <div className="department-summary-card">
          <div className="department-summary-icon employee-icon">
            <Users size={22} />
          </div>

          <div>
            <p>Total Employees</p>
            <h2>{totalEmployees}</h2>
          </div>
        </div>

      </div>

      {/* Search */}
      <div className="department-toolbar">
        <div className="department-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search by department name or code..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          {searchTerm && (
            <button
              className="department-clear-search"
              onClick={() => setSearchTerm("")}
              title="Clear search"
            >
              <X size={17} />
            </button>
          )}
        </div>
      </div>

      {/* Department Table */}
      <div className="department-table-container">

        <div className="department-table-heading">
          <h2>All Departments</h2>
          <span>{filteredDepartments.length} departments</span>
        </div>

        {loading ? (
          <div className="department-message">
            Loading departments...
          </div>
        ) : error ? (
          <div className="department-message department-error">
            <p>{error}</p>
            <button onClick={fetchDepartments}>Retry</button>
          </div>
        ) : filteredDepartments.length === 0 ? (
          <div className="department-message">
            No departments found.
          </div>
        ) : (
          <div className="department-table-responsive">
            <table className="department-table">
              <thead>
                <tr>
                  <th>Department Code</th>
                  <th>Department Name</th>
                  <th>Description</th>
                  <th>Employees</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredDepartments.map((department) => (
                  <tr key={department.id}>
                    <td className="department-code">
                      {department.departmentCode}
                    </td>

                    <td className="department-name">
                      <div className="department-name-cell">
                        <div className="department-avatar">
                          <Building2 size={17} />
                        </div>

                        {department.departmentName}
                      </div>
                    </td>

                    <td className="department-description">
                      {department.description || "No description"}
                    </td>

                    <td>
                      <span className="department-employee-count">
                        <Users size={15} />
                        {department.employeeCount ?? 0}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`department-status ${
                          department.status?.toLowerCase() === "active"
                            ? "active"
                            : "inactive"
                        }`}
                      >
                        {department.status}
                      </span>
                    </td>

                    <td>
                      <div className="department-actions">

                        <button
                          className="department-action-button view"
                          title="View Department"
                          onClick={() =>
                            navigate(`/departments/${department.id}`)
                          }
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          className="department-action-button edit"
                          title="Edit Department"
                          onClick={() =>
                            navigate(`/departments/edit/${department.id}`)
                          }
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          className="department-action-button delete"
                          title="Delete Department"
                          onClick={() =>
                            handleDelete(
                              department.id,
                              department.departmentName
                            )
                          }
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}

export default Departments;
