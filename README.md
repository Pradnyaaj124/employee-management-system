\# ABIS Workforce ERP – Employee Management System



A full-stack Employee Management System developed as part of the ABIS Java Full Stack Developer Internship Program.



The application helps administrators manage employee records, departments, and workforce information through a responsive web interface.



\## Technologies Used



\### Frontend

\- React.js

\- Vite

\- JavaScript

\- React Router DOM

\- Axios

\- Recharts

\- Lucide React

\- CSS



\### Backend

\- Java 21

\- Spring Boot

\- Spring Data JPA

\- Hibernate

\- Maven

\- REST APIs



\### Database

\- MySQL 8



\### Development Tools

\- IntelliJ IDEA

\- Visual Studio Code

\- Postman

\- Git and GitHub



\## Features



\### 1. Dashboard

\- Total employee statistics

\- Active and inactive employee counts

\- Total departments

\- Department-wise employee distribution chart

\- Recent employee joiners



\### 2. Employee Management

\- Add new employees

\- View employee directory

\- View individual employee details

\- Edit employee information

\- Delete employee records

\- Search and filter employees

\- Sort and paginate employee records



\### 3. Department Management

\- Add departments

\- View all departments

\- View department details

\- Edit department information

\- Delete departments

\- View employee count by department



\### 4. Reports

\- Employee reports

\- Department-wise reports

\- Employee status reports

\- CSV export



\### 5. Settings

\- Application information

\- Technology stack details



\## Project Structure



```text

employee-management-system/

├── backend/

│   ├── src/

│   │   ├── main/

│   │   │   ├── java/

│   │   │   └── resources/

│   │   └── test/

│   └── pom.xml

│

├── frontend/

│   ├── src/

│   │   ├── components/

│   │   ├── pages/

│   │   ├── services/

│   │   └── styles/

│   └── package.json

│

├── .gitignore

└── README.md

```



\## Installation and Setup



\### Prerequisites

\- Java JDK 21

\- Node.js and npm

\- MySQL Server 8

\- Git



\### 1. Clone the Repository



```bash

git clone https://github.com/Pradnyaaj124/employee-management-system.git

cd employee-management-system

```



\### 2. Database Configuration



Create a MySQL database:



```sql

CREATE DATABASE employee\_management\_system;

```



Configure the database credentials using environment variables.



In `backend/src/main/resources/application.properties`:



```properties

spring.application.name=employee-management-system

spring.datasource.url=jdbc:mysql://localhost:3306/employee\_management\_system

spring.datasource.username=root

spring.datasource.password=${DB\_PASSWORD}

spring.jpa.hibernate.ddl-auto=update

spring.jpa.show-sql=true

spring.jpa.properties.hibernate.format\_sql=true

```



Set the `DB\_PASSWORD` environment variable to your MySQL password.



\### 3. Run the Backend



Navigate to the backend directory:



```bash

cd backend

```



Run the Spring Boot application:



```bash

.\\mvnw.cmd spring-boot:run

```



Backend URL:



`http://localhost:8080`



\### 4. Run the Frontend



Open another terminal:



```bash

cd frontend

```



Install dependencies:



```bash

npm install

```



Start the development server:



```bash

npm run dev

```



Frontend URL:



`http://localhost:5173`



\## API Modules



| Module | Base URL |

|---|---|

| Employees | `/api/employees` |

| Departments | `/api/departments` |

| Dashboard | `/api/dashboard` |



\## Application Highlights



\- RESTful API architecture

\- Layered backend architecture

\- DTO-based request and response handling

\- Input validation and exception handling

\- React component-based frontend

\- Responsive user interface

\- MySQL database integration



\## Developer



\*\*Developed as part of the ABIS Java Full Stack Developer Internship Program.\*\*

