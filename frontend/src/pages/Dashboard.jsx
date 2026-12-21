
import { useEffect, useState } from "react";
import axios from "axios";

import {
  Users,
  UserCheck,
  UserX,
  Building2,
  UserPlus
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import "../styles/Dashboard.css";

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" && window.innerWidth <= 600
  );

  // Detect mobile screen size
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 600);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Fetch dashboard data
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await axios.get(
          "https://employee-management-system-hk84.onrender.com/api/dashboard"
        );

        setDashboard(response.data);
      } catch (err) {
        console.error("Dashboard API error:", err);
        setError("Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="dashboard-message">
        Loading dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        {error}
      </div>
    );
  }

  if (!dashboard) {
    return null;
  }

  const statistics = [
    {
      title: "Total Employees",
      value: dashboard.totalEmployees,
      icon: Users,
      color: "blue"
    },
    {
      title: "Active Employees",
      value: dashboard.activeEmployees,
      icon: UserCheck,
      color: "green"
    },
    {
      title: "Inactive Employees",
      value: dashboard.inactiveEmployees,
      icon: UserX,
      color: "orange"
    },
    {
      title: "Departments",
      value: dashboard.totalDepartments,
      icon: Building2,
      color: "purple"
    }
  ];

  return (
    <div className="dashboard">

      <div className="dashboard-heading">
        <div>
          <h1>Dashboard</h1>
          <p>
            Welcome back! Here's your employee overview.
          </p>
        </div>

        <button className="add-employee-button">
          <UserPlus size={18} />
          Add Employee
        </button>
      </div>

      <div className="stats-grid">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div className="stat-card" key={item.title}>
              <div className={`stat-icon ${item.color}`}>
                <Icon size={23} />
              </div>

              <div>
                <p>{item.title}</p>
                <h2>{item.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      <div className="dashboard-grid">

        {/* Department Distribution */}
        <div className="dashboard-panel chart-panel">

          <div className="panel-heading">
            <h3>Department Distribution</h3>
            <span>Employees by department</span>
          </div>

          {dashboard.departmentDistribution.length === 0 ? (
            <p className="empty-message">
              No department data available.
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={dashboard.departmentDistribution}
                layout="vertical"
                margin={{
                  top: 5,
                  right: isMobile ? 10 : 25,
                  left: isMobile ? 0 : 15,
                  bottom: 5
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                />

                <XAxis
                  type="number"
                  allowDecimals={false}
                  tick={{ fontSize: isMobile ? 10 : 12 }}
                />

                <YAxis
                  type="category"
                  dataKey="departmentName"
                  width={isMobile ? 105 : 145}
                  tick={{
                    fontSize: isMobile ? 10 : 12,
                    fill: "#64748b"
                  }}
                />

                <Tooltip />

                <Bar
                  dataKey="employeeCount"
                  name="Employees"
                  fill="#2563eb"
                  barSize={isMobile ? 20 : 25}
                  radius={[0, 6, 6, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Recent Joiners */}
        <div className="dashboard-panel recent-panel">

          <div className="panel-heading">
            <h3>Recent Joiners</h3>
            <span>Latest employees</span>
          </div>

          {dashboard.recentJoiners.length === 0 ? (
            <p className="empty-message">
              No recent employees found.
            </p>
          ) : (
            <div className="recent-list">
              {dashboard.recentJoiners.map((employee) => (
                <div
                  className="recent-employee"
                  key={employee.id}
                >
                  <div className="employee-avatar">
                    {employee.fullName.charAt(0).toUpperCase()}
                  </div>

                  <div className="employee-details">
                    <h4>{employee.fullName}</h4>
                    <p>{employee.departmentName}</p>
                  </div>

                  <span className="employee-status">
                    {employee.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
