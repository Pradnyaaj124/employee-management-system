import "../styles/Settings.css";

function Settings() {
  return (
    <div className="settings-page">
      <div className="settings-heading">
        <h1>Settings</h1>
        <p>Basic application information</p>
      </div>

      <div className="settings-card">
        <h2>Profile Information</h2>
        <div className="settings-info">
          <p><strong>Application:</strong> ABIS Workforce ERP</p>
          <p><strong>Module:</strong> Employee Management System</p>
          <p><strong>Version:</strong> 1.0.0</p>
        </div>
      </div>

      <div className="settings-card">
        <h2>Technology Stack</h2>
        <div className="settings-info">
          <p><strong>Frontend:</strong> React.js</p>
          <p><strong>Backend:</strong> Java Spring Boot</p>
          <p><strong>Database:</strong> MySQL</p>
        </div>
      </div>

      <div className="settings-card">
        <h2>About Application</h2>
        <p>
          ABIS Workforce ERP is an employee management
          application designed to manage employee records,
          departments and workforce information efficiently.
        </p>
      </div>
    </div>
  );
}

export default Settings;
