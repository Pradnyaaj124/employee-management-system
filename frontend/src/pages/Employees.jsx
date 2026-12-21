import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Search,
  UserPlus,
  Eye,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import "../styles/Employees.css";

const API_URL = "https://employee-management-system-hk84.onrender.com/api";

function Employees() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const pageSize = 5;

  // Fetch all departments
  const fetchDepartments = async () => {
    try {
      const response = await axios.get(`${API_URL}/departments`);
      setDepartments(response.data);
    } catch (error) {
      console.error("Error fetching departments:", error);
    }
  };

  // Fetch employees based on search, filters, sorting or pagination
  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      let response;

      if (searchTerm.trim()) {
        response = await axios.get(
          `${API_URL}/employees/search`,
          {
            params: { keyword: searchTerm.trim() },
          }
        );

        setEmployees(response.data);
        setTotalPages(0);
        setTotalElements(response.data.length);
      } else if (selectedDepartment) {
        response = await axios.get(
          `${API_URL}/employees/department/${selectedDepartment}`
        );

        setEmployees(response.data);
        setTotalPages(0);
        setTotalElements(response.data.length);
      } else if (selectedStatus) {
        response = await axios.get(
          `${API_URL}/employees/status/${selectedStatus}`
        );

        setEmployees(response.data);
        setTotalPages(0);
        setTotalElements(response.data.length);
      } else if (sortOrder === "ascending") {
        response = await axios.get(
          `${API_URL}/employees/sort/ascending`
        );

        setEmployees(response.data);
        setTotalPages(0);
        setTotalElements(response.data.length);
      } else if (sortOrder === "descending") {
        response = await axios.get(
          `${API_URL}/employees/sort/descending`
        );

        setEmployees(response.data);
        setTotalPages(0);
        setTotalElements(response.data.length);
      } else {
        response = await axios.get(
          `${API_URL}/employees/paginated`,
          {
            params: {
              page: page,
              size: pageSize,
            },
          }
        );

        setEmployees(response.data.content || []);
        setTotalPages(response.data.totalPages || 0);
        setTotalElements(response.data.totalElements || 0);
      }
    } catch (error) {
      console.error("Error fetching employees:", error);
      setError("Unable to load employees. Please try again.");
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  }, [
    searchTerm,
    selectedDepartment,
    selectedStatus,
    sortOrder,
    page,
  ]);

  // Load departments when component opens
  useEffect(() => {
    fetchDepartments();
  }, []);

  // Load employees whenever search, filters or page changes
  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  // Delete employee
  const handleDelete = async (id, employeeName) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${employeeName}?`
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/employees/${id}`);

      alert("Employee deleted successfully!");

      // Refresh the employee list
      if (
        !searchTerm.trim() &&
        !selectedDepartment &&
        !selectedStatus &&
        !sortOrder &&
        employees.length === 1 &&
        page > 0
      ) {
        setPage((previousPage) => previousPage - 1);
      } else {
        fetchEmployees();
      }
    } catch (error) {
      console.error("Error deleting employee:", error);

      alert(
        error.response?.data?.message ||
        "Unable to delete employee. Please try again."
      );
    }
  };

  // Clear all filters
  const clearFilters = () => {
    setSearchTerm("");
    setSelectedDepartment("");
    setSelectedStatus("");
    setSortOrder("");
    setPage(0);
  };

  const filtersApplied =
    searchTerm.trim() ||
    selectedDepartment ||
    selectedStatus ||
    sortOrder;

  return (
    <div className="employees-page">

      {/* Page Heading */}
      <div className="employees-page-heading">
        <div>
          <h1>Employee Directory</h1>
          <p>Manage and view all employees in your organization.</p>
        </div>

        <button
          className="add-employee-button"
          onClick={() => navigate("/employees/add")}
        >
          <UserPlus size={18} />
          Add Employee
        </button>
      </div>

      {/* Search and Filters */}
      <div className="employee-filters">

        <div className="employee-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search by employee name or ID..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(0);
            }}
          />
        </div>

        <select
          value={selectedDepartment}
          onChange={(e) => {
            setSelectedDepartment(e.target.value);
            setPage(0);
          }}
        >
          <option value="">All Departments</option>

          {departments.map((department) => (
            <option key={department.id} value={department.id}>
              {department.departmentName}
            </option>
          ))}
        </select>

        <select
          value={selectedStatus}
          onChange={(e) => {
            setSelectedStatus(e.target.value);
            setPage(0);
          }}
        >
          <option value="">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => {
            setSortOrder(e.target.value);
            setPage(0);
          }}
        >
          <option value="">Sort By</option>
          <option value="ascending">Joining Date: Oldest First</option>
          <option value="descending">Joining Date: Newest First</option>
        </select>

        {filtersApplied && (
          <button
            className="clear-filters-button"
            onClick={clearFilters}
          >
            <X size={16} />
            Clear
          </button>
        )}
      </div>

      {/* Employee Table */}
      <div className="employee-table-container">

        <div className="employee-table-heading">
          <h2>All Employees</h2>
          <span>{totalElements} employees</span>
        </div>

        {loading ? (
          <div className="employee-table-message">
            Loading employees...
          </div>
        ) : error ? (
          <div className="employee-table-message error-text">
            {error}
          </div>
        ) : employees.length === 0 ? (
          <div className="employee-table-message">
            No employees found.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="employee-table">
              <thead>
                <tr>
                  <th>Employee ID</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Designation</th>
                  <th>Employment Type</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.id}>
                    <td className="employee-id">
                      {employee.employeeCode}
                    </td>

                    <td className="employee-name">
                      {employee.fullName}
                    </td>

                    <td>{employee.email}</td>

                    <td>{employee.departmentName}</td>

                    <td>{employee.designation}</td>

                    <td>{employee.employmentType}</td>

                    <td>
                      <span
                        className={`status-badge ${
                          employee.status?.toLowerCase() === "active"
                            ? "active"
                            : "inactive"
                        }`}
                      >
                        {employee.status}
                      </span>
                    </td>

                    <td>
                      <div className="employee-actions">

                        {/* View Employee */}
                        <button
                          className="action-button view-button"
                          title="View Employee"
                          onClick={() =>
                            navigate(`/employees/${employee.id}`)
                          }
                        >
                          <Eye size={17} />
                        </button>

                        {/* Edit Employee */}
                        <button
                          className="action-button edit-button"
                          title="Edit Employee"
                          onClick={() =>
                            navigate(`/employees/edit/${employee.id}`)
                          }
                        >
                          <Pencil size={17} />
                        </button>

                        {/* Delete Employee */}
                        <button
                          className="action-button delete-button"
                          title="Delete Employee"
                          onClick={() =>
                            handleDelete(
                              employee.id,
                              employee.fullName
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

        {/* Pagination */}
        {!filtersApplied && !loading && !error && employees.length > 0 && (
          <div className="employee-pagination">

            <span>
              Showing {page * pageSize + 1} to{" "}
              {page * pageSize + employees.length} of{" "}
              {totalElements} employees
            </span>

            <div className="pagination-buttons">

              <button
                disabled={page === 0}
                onClick={() => setPage((previous) => previous - 1)}
              >
                <ChevronLeft size={18} />
                Previous
              </button>

              <span>
                Page {page + 1} of {Math.max(totalPages, 1)}
              </span>

              <button
                disabled={page + 1 >= totalPages}
                onClick={() => setPage((previous) => previous + 1)}
              >
                Next
                <ChevronRight size={18} />
              </button>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Employees;
