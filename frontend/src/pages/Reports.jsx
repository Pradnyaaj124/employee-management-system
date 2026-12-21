import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  FileText,
  Users,
  UserCheck,
  UserX,
  Building2,
  Search,
  Download,
  RefreshCw,
} from "lucide-react";
import "../styles/Reports.css";

const API_URL = "https://employee-management-system-hk84.onrender.com/api";

function Reports() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [reportType, setReportType] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReportData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [employeeResponse, departmentResponse] = await Promise.all([
        axios.get(`${API_URL}/employees`),
        axios.get(`${API_URL}/departments`),
      ]);

      setEmployees(employeeResponse.data);
      setDepartments(departmentResponse.data);
    } catch (err) {
      console.error(err);
      setError("Unable to load report data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReportData();
  }, [fetchReportData]);

  const activeEmployees = employees.filter(
    (emp) => emp.status?.toLowerCase() === "active"
  ).length;

  const inactiveEmployees = employees.filter(
    (emp) => emp.status?.toLowerCase() === "inactive"
  ).length;

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const keyword = searchTerm.toLowerCase().trim();

      const matchesSearch =
        !keyword ||
        employee.fullName?.toLowerCase().includes(keyword) ||
        employee.employeeCode?.toLowerCase().includes(keyword);

      const matchesDepartment =
        !selectedDepartment ||
        String(employee.departmentId) === selectedDepartment;

      const matchesStatus =
        !selectedStatus ||
        employee.status?.toLowerCase() === selectedStatus.toLowerCase();

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [employees, searchTerm, selectedDepartment, selectedStatus]);

  const departmentReport = departments.map((department) => ({
    ...department,
    employeeCount: employees.filter(
      (employee) =>
        String(employee.departmentId) === String(department.id)
    ).length,
  }));

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedDepartment("");
    setSelectedStatus("");
    setReportType("all");
  };

  const downloadCSV = () => {
    if (filteredEmployees.length === 0) {
      alert("No employee records available to download.");
      return;
    }

    const columns = [
      "Employee Code",
      "Full Name",
      "Email",
      "Phone",
      "Department",
      "Designation",
      "Employment Type",
      "Status",
      "Joining Date",
    ];

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const rows = [
      columns.map(escapeCSV).join(","),
      ...filteredEmployees.map((employee) =>
        [
          employee.employeeCode,
          employee.fullName,
          employee.email,
          employee.phone,
          employee.departmentName,
          employee.designation,
          employee.employmentType,
          employee.status,
          employee.joiningDate,
        ]
          .map(escapeCSV)
          .join(",")
      ),
    ];

    const blob = new Blob(["\uFEFF" + rows.join("\r\n")], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "employee-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="reports-page">
      <div className="reports-heading">
        <div>
          <h1>Reports & Analytics</h1>
          <p>View employee and department information.</p>
        </div>

        <button
          className="report-refresh-button"
          onClick={fetchReportData}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Refresh Data
        </button>
      </div>

      {/* Statistics */}
      <div className="report-stats-grid">
        <div className="report-stat-card">
          <div className="report-stat-icon blue"><Users size={22} /></div>
          <div>
            <p>Total Employees</p>
            <h2>{employees.length}</h2>
          </div>
        </div>

        <div className="report-stat-card">
          <div className="report-stat-icon green"><UserCheck size={22} /></div>
          <div>
            <p>Active Employees</p>
            <h2>{activeEmployees}</h2>
          </div>
        </div>

        <div className="report-stat-card">
          <div className="report-stat-icon red"><UserX size={22} /></div>
          <div>
            <p>Inactive Employees</p>
            <h2>{inactiveEmployees}</h2>
          </div>
        </div>

        <div className="report-stat-card">
          <div className="report-stat-icon purple"><Building2 size={22} /></div>
          <div>
            <p>Total Departments</p>
            <h2>{departments.length}</h2>
          </div>
        </div>
      </div>

      {/* Report Selection */}
      <div className="report-selection-card">
        <div className="report-section-heading">
          <FileText size={20} />
          <h2>Generate Report</h2>
        </div>

        <div className="report-type-grid">
          <button
            className={`report-type-card ${reportType === "all" ? "selected" : ""}`}
            onClick={() => setReportType("all")}
          >
            <Users size={21} />
            All Employees
          </button>

          <button
            className={`report-type-card ${reportType === "department" ? "selected" : ""}`}
            onClick={() => {
              setReportType("department");
              setSelectedStatus("");
            }}
          >
            <Building2 size={21} />
            Department-wise
          </button>

          <button
            className={`report-type-card ${reportType === "status" ? "selected" : ""}`}
            onClick={() => {
              setReportType("status");
              setSelectedDepartment("");
            }}
          >
            <UserCheck size={21} />
            Status Report
          </button>
        </div>

        {/* Simple Filters */}
        <div className="report-filters">
          <div className="report-filter-group">
            <label>Search Employee</label>
            <div className="report-search-input">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search name or employee ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="report-filter-group">
            <label>Department</label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
            >
              <option value="">All Departments</option>
              {departments.map((department) => (
                <option key={department.id} value={department.id}>
                  {department.departmentName}
                </option>
              ))}
            </select>
          </div>

          <div className="report-filter-group">
            <label>Employee Status</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <button className="report-reset-button" onClick={resetFilters}>
            Reset Filters
          </button>
        </div>
      </div>

      {/* Department Distribution */}
      {reportType === "department" && (
        <div className="report-results-card department-report-card">
          <div className="report-results-heading">
            <div>
              <h2>Department Employee Distribution</h2>
              <p>Number of employees in each department</p>
            </div>
          </div>

          <div className="department-report-list">
            {departmentReport.map((department) => {
              const percentage =
                employees.length > 0
                  ? (department.employeeCount / employees.length) * 100
                  : 0;

              return (
                <div className="department-report-item" key={department.id}>
                  <div className="department-report-info">
                    <span>{department.departmentName}</span>
                    <strong>{department.employeeCount} employees</strong>
                  </div>

                  <div className="department-report-progress">
                    <div style={{ width: `${percentage}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Employee Results */}
      <div className="report-results-card">
        <div className="report-results-heading">
          <div>
            <h2>
              {reportType === "department"
                ? "Department Employee Report"
                : reportType === "status"
                ? "Employee Status Report"
                : "All Employees Report"}
            </h2>
            <p>{filteredEmployees.length} employee records found</p>
          </div>

          <button
            className="report-download-button"
            onClick={downloadCSV}
            disabled={loading || filteredEmployees.length === 0}
          >
            <Download size={17} />
            Download CSV
          </button>
        </div>

        {loading ? (
          <div className="report-message">Loading report data...</div>
        ) : error ? (
          <div className="report-message report-error">{error}</div>
        ) : filteredEmployees.length === 0 ? (
          <div className="report-message">No employee records found.</div>
        ) : (
          <div className="report-table-wrapper">
            <table className="report-table">
              <thead>
                <tr>
                  <th>Employee ID</th>
                  <th>Employee Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Designation</th>
                  <th>Employment Type</th>
                  <th>Joining Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredEmployees.map((employee) => (
                  <tr key={employee.id}>
                    <td className="report-employee-code">
                      {employee.employeeCode}
                    </td>
                    <td className="report-employee-name">
                      {employee.fullName}
                    </td>
                    <td>{employee.email}</td>
                    <td>{employee.departmentName}</td>
                    <td>{employee.designation}</td>
                    <td>{employee.employmentType}</td>
                    <td>{employee.joiningDate}</td>
                    <td>
                      <span
                        className={`report-status ${
                          employee.status?.toLowerCase() === "active"
                            ? "active"
                            : "inactive"
                        }`}
                      >
                        {employee.status}
                      </span>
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

export default Reports;
