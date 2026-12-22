# HRManager – Employee Management System

A full-stack Employee Management System developed as part of the **ABIS Internship Program – Java Full Stack Week 1 Project (JFS-W1-001)**.

HRManager is a workforce administration application designed to manage employee records and department information through a user-friendly web interface.

---

## Live Deployment

| Component | Platform | URL |
|---|---|---|
| Frontend | Vercel | [HRManager](https://employee-management-system-sage-six.vercel.app/) |
| Backend | Render | [Backend URL](https://employee-management-system-hk84.onrender.com) |
| Dashboard API | Render | [Dashboard API](https://employee-management-system-hk84.onrender.com/api/dashboard) |
| Database | TiDB Cloud | MySQL-compatible cloud database |

**Note:** The free Render backend may sleep after inactivity, so the first request may take longer to respond.

---

## Project Links

| Deliverable | Link |
|---|---|
| GitHub Repository | [View Source Code](https://github.com/Pradnyaaj124/employee-management-system) |
| Live Application | [Open HRManager](https://employee-management-system-sage-six.vercel.app/) |
| Backend API | [Test Dashboard API](https://employee-management-system-hk84.onrender.com/api/dashboard) |
| Postman Collection | [View Postman Collection](https://github.com/Pradnyaaj124/employee-management-system/blob/main/ABIS_Workforce_ERP_Postman_Collection.json) |
| Database Schema | [View schema.sql](https://github.com/Pradnyaaj124/employee-management-system/blob/main/schema.sql) |

---

## Technology Stack

- **Frontend:** React.js, Vite, JavaScript, React Router DOM, Axios, Recharts, Lucide React, CSS
- **Backend:** Java 21, Spring Boot, Spring Data JPA, Hibernate, Maven, RESTful APIs
- **Database:** MySQL 8 (local development), TiDB Cloud Starter (deployed application)
- **Tools and Deployment:** IntelliJ IDEA, Visual Studio Code, Postman, Git, GitHub, Render, Vercel

---

## Features and Functional Modules

### 1. Workforce Dashboard

- Displays employee statistics.
- Displays department count.
- Department-wise employee distribution chart.
- Displays recently joined employees.

### 2. Employee Management

- Register new employees.
- View employee records.
- View individual employee profiles.
- Update employee information.
- Delete employee records.

### 3. Employee Directory

- Displays employee records in a directory.
- Search and filter employee records.
- View individual employee profiles.

### 4. Department Management

- Add departments.
- View department records.
- View department details.
- Update department information.
- Delete department records.

### 5. Reports

- Employee and department-related reports.

### 6. Settings

- Application information.

---

## Project Structure

```text
employee-management-system/
├── backend/
│   ├── src/main/java/com/abis/ems/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── dto/
│   │   ├── entity/
│   │   ├── exception/
│   │   ├── mapper/
│   │   ├── repository/
│   │   └── service/
│   │       └── impl/
│   ├── src/main/resources/
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   ├── index.html
│   └── package.json
│
├── ABIS_Workforce_ERP_Postman_Collection.json
├── schema.sql
├── .gitignore
└── README.md
```

---

## Installation and Setup

### Prerequisites

- Java JDK 21
- Node.js and npm
- MySQL Server 8
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Pradnyaaj124/employee-management-system.git
cd employee-management-system
```

### 2. Database Configuration

Create the local MySQL database:

```sql
CREATE DATABASE employee_management_system;
```

Configure the database connection in:

`backend/src/main/resources/application.properties`

```properties
spring.application.name=employee-management-system

spring.datasource.url=jdbc:mysql://localhost:3306/employee_management_system
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

server.port=${PORT:8080}
```

Set the `DB_PASSWORD` environment variable to your local MySQL password.

Do not commit database passwords or other credentials to GitHub.

### 3. Run the Backend

**Windows PowerShell:**

```powershell
cd backend
$env:DB_PASSWORD="your_mysql_password"
.\mvnw.cmd spring-boot:run
```

**macOS/Linux:**

```bash
cd backend
export DB_PASSWORD="your_mysql_password"
./mvnw spring-boot:run
```

Backend URL:

`http://localhost:8080`

### 4. Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

---

## REST API Overview

The backend provides REST APIs for employee management, department management and dashboard data.

### Employee APIs

| HTTP Method | Endpoint | Functionality |
|---|---|---|
| POST | `/api/employees` | Register an employee |
| GET | `/api/employees` | Retrieve employee records |
| GET | `/api/employees/{id}` | Retrieve employee details |
| PUT | `/api/employees/{id}` | Update employee information |
| DELETE | `/api/employees/{id}` | Delete an employee |

### Department APIs

| HTTP Method | Endpoint | Functionality |
|---|---|---|
| POST | `/api/departments` | Add a department |
| GET | `/api/departments` | Retrieve department records |
| GET | `/api/departments/{id}` | Retrieve department details |
| PUT | `/api/departments/{id}` | Update a department |
| DELETE | `/api/departments/{id}` | Delete a department |

### Dashboard API

| HTTP Method | Endpoint | Functionality |
|---|---|---|
| GET | `/api/dashboard` | Retrieve dashboard statistics |

---

## Backend Implementation

- Layered architecture with entity, repository, service and controller packages.
- DTO-based request and response handling.
- Spring Data JPA and Hibernate for database operations.
- Employee and Department entity relationship using `@ManyToOne`.
- REST API development using Spring Boot.

---

## Database Design

The application uses two main entities:

**Employee**

- ID
- Employee Code
- Full Name
- Email
- Phone
- Date of Birth
- Joining Date
- Designation
- Employment Type
- Status
- Department ID

**Department**

- ID
- Department Code
- Department Name
- Description
- Status

**Relationship:** One department can have multiple employees, while each employee belongs to one department.

Refer to [schema.sql](https://github.com/Pradnyaaj124/employee-management-system/blob/main/schema.sql) for the database schema.

---

## Deployment Architecture

The React frontend is deployed on Vercel, the Spring Boot backend is deployed on Render, and the application uses TiDB Cloud as its MySQL-compatible database.

The frontend communicates with the backend through REST APIs, and the backend handles database operations using Spring Data JPA and Hibernate.

---

## Developer

**Pradnya Jadhav**  
Java Full Stack Developer Intern  
ABIS Internship 
Project ID: JFS-W1-001