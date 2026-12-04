http://localhost:8080/

https://employeesalary-managementsystem-production.up.railway.app/

# Employee Management System

A web-based Employee Management System developed using Spring Boot, MySQL, HTML, CSS, Bootstrap, and JavaScript. The application allows users to add, view, update, delete, and search employee records, and generate reports through a simple and user-friendly dashboard.

## Features

- Add new employees.
- Automatically generate employee numbers (auto-increment ID).
- View all employee records in a table.
- Search employees by employee number.
- Update existing employee details.
- Delete employees with a confirmation dialog.
- Search employees by name starting letter (prefix search).
- Experience report: employees who joined before a calculated cutoff date.
- Salary report: employees earning at least a minimum salary.
- Dashboard showing total employee count and total basic salary.
- Validate employee details on both frontend and backend.
- Employee name cannot be empty.
- Date of joining cannot be a future date.
- Gender is required (Male / Female / Other).
- Basic salary must be greater than zero.
- Meaningful JSON error messages for invalid input and missing employees.
- Responsive and user-friendly interface.

## Technologies Used

**Frontend**
- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- Fetch API

**Backend**
- Java
- Spring Boot 3.3.5
- Spring Data JPA
- Hibernate
- Spring Boot Validation
- REST API

**Database**
- MySQL

**Tools**
- Eclipse / Spring Tools Suite
- MySQL Workbench
- Postman
- Git and GitHub

## Project Architecture

The project follows a layered architecture:

1. **Controller Layer:** Handles HTTP requests and REST API endpoints.
2. **Service Layer:** Contains the business logic and employee operations.
3. **Repository Layer:** Communicates with the MySQL database using Spring Data JPA.
4. **Entity Layer:** Represents the database table.
5. **DTO Layer:** Transfers employee data between frontend and backend.
6. **Exception Layer:** Handles errors globally and returns clean JSON messages.
7. **Frontend Layer:** Provides the user interface using HTML, CSS, Bootstrap, and JavaScript.

## REST API Endpoints

**Base URL:**

```text
http://localhost:8080/api/v1/employees
```

| Operation | HTTP Method | Endpoint | Status |
|---|---|---|---|
| Add Employee | POST | `/` | 201 |
| Get All Employees | GET | `/` | 200 |
| Get Employee by ID | GET | `/{empNo}` | 200 |
| Update Employee | PUT | `/{empNo}` | 200 |
| Delete Employee | DELETE | `/{empNo}` | 204 |
| Search by Name Prefix | GET | `/reports/prefix?letter={letter}` | 200 |
| Experience Report | GET | `/reports/experience?years={years}` | 200 |
| Salary Report | GET | `/reports/salary?minSalary={amount}` | 200 |

## Database Configuration

The application uses MySQL as its relational database.

**Database:** `employee_db`  **Table:** `employee`

| Column | Type | Constraint |
|---|---|---|
| empno | INT | Primary Key, Auto Increment |
| emp_name | VARCHAR(100) | NOT NULL |
| doj | DATE | NOT NULL |
| gender | VARCHAR(10) | NOT NULL |
| bsalary | DECIMAL(10,2) | NOT NULL |

To configure the database locally:

1. Install MySQL Server.
2. Create a database named `employee_db` (or let the application create it automatically).
3. Configure the database connection in `application.properties` using your local database credentials.
4. Run the Spring Boot application.

**Note:** Do not commit actual database passwords or other sensitive credentials to GitHub.

## How to Run the Project Locally

### Prerequisites

- Java JDK 17 or later
- Maven
- MySQL Server
- Eclipse IDE / Spring Tools Suite

### Steps

1. Clone the repository:

```bash
git clone https://github.com/sathwiksn/EmployeeSalary-_ManagementSystem.git
```

2. Open the project in Eclipse or Spring Tools Suite (File → Import → Existing Maven Projects).

3. Create the MySQL database:

```sql
CREATE DATABASE employee_db;
```

4. Configure your local database connection in `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employee_db
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

5. Run the main Spring Boot application:

```text
EmployeeApplication.java
```

6. Open the application in your browser:

```text
http://localhost:8080
```

## Screenshots

### Application UI

#### 1. Dashboard

![Dashboard](dashbord.png)
<img width="1592" height="245" alt="dashbord" src="https://github.com/user-attachments/assets/c0e43c93-5395-4b9c-a2d6-81ff9ee2187a" />


#### 2. Employee Registration

![Employee Registration](employee%20registration.png)
<img width="1573" height="380" alt="employee registration" src="https://github.com/user-attachments/assets/7a8d775e-7b9f-43a4-b1e9-afc78620d79e" />


#### 3. Employee Records

![Employee Records](employeee%20records.png)
<img width="1572" height="318" alt="employee reports" src="https://github.com/user-attachments/assets/48bd02f7-f9df-48f7-a063-468fb09e0d04" />


#### 4. Employee Reports

![Employee Reports](employee%20reports.png)
<img width="1601" height="481" alt="employeee records" src="https://github.com/user-attachments/assets/4501355f-196f-48b4-b314-db8603f47a0c" />


## GitHub Repository

https://github.com/sathwiksn/EmployeeSalary-_ManagementSystem

## Author

**  SATHWIK S N**

- GitHub: https://github.com/sathwiksn
- LinkedIn: YOUR LINKEDIN URL HERE

---

This project was developed as an academic mini project to demonstrate full-stack web development, REST API development, database integration, and CRUD operations using Spring Boot and MySQL.
