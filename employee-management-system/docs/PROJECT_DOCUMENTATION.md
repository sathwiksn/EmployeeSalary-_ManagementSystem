# Employee Management System - Project Documentation

## 1. Abstract
The Employee Management System is a web application that stores and manages employee records. It uses a Spring Boot REST API with Spring Data JPA and MySQL for the backend, and an HTML, CSS, Bootstrap 5 and Vanilla JavaScript dashboard for the frontend. Users can add, view, update and delete employees and generate reports by name prefix, years of experience and minimum salary.

## 2. Problem Statement
Managing employee details manually in registers or scattered spreadsheets is slow, error-prone and hard to search. A simple, validated, database-backed web application is needed to maintain employee data and extract useful reports quickly.

## 3. Objectives
- Provide complete CRUD operations for employee records.
- Store data permanently in a MySQL database.
- Validate input (name, joining date, gender, salary) on both client and server.
- Offer reports: name prefix, experience and salary.
- Follow a clean layered architecture (Controller, Service, Repository, Entity).
- Provide a responsive, easy-to-use dashboard without any frontend framework.

## 4. Existing System
Records are maintained in paper files or Excel sheets. There is no validation, no concurrent access, no central storage, searching is manual, and data can be lost or duplicated.

## 5. Proposed System
A web-based system with a REST API backend and browser dashboard. Data is centrally stored in MySQL, validated automatically, searchable through reports, and accessible from any browser on the network.

## 6. Software and Hardware Requirements
**Software:** JDK 17+, Spring Boot 3.3.5, Maven, MySQL 8, STS/Eclipse/IntelliJ, any modern browser (Chrome/Edge/Firefox), Postman.
**Hardware:** Any PC with 4 GB RAM (8 GB recommended), dual-core processor, 1 GB free disk space.

## 7. System Architecture
```
Browser (HTML + Bootstrap + JS fetch)
        |  HTTP / JSON
        v
Controller  (EmployeeController)        -> receives requests, returns responses
        v
Service     (EmployeeService/Impl)      -> business logic, validation, DTO <-> Entity
        v
Repository  (EmployeeRepository)        -> database access via Spring Data JPA
        v
MySQL       (employee_db.employee)
```
`GlobalExceptionHandler` sits beside the controller and converts exceptions to JSON errors.

## 8. Four-Layer Architecture Explanation
1. **Controller layer** - Handles HTTP requests (`@RestController`), maps URLs, validates the body with `@Valid`, and returns status codes (201, 200, 204).
2. **Service layer** - Contains business logic: converting DTO to entity, throwing `ResourceNotFoundException`, validating report parameters, and calculating the experience cutoff date `LocalDate.now().minusYears(years)`.
3. **Repository layer** - Interface extending `JpaRepository<Employee, Integer>`; provides CRUD and the three derived queries without writing SQL.
4. **Entity layer** - `Employee` class mapped to the `employee` table with JPA and validation annotations.

Benefit: each layer has one job, so code is easier to read, test and change.

## 9. Database Schema
Database: `employee_db`  Table: `employee`

| Column | Type | Constraint |
|---|---|---|
| empno | INT | Primary Key, Auto Increment |
| emp_name | VARCHAR(100) | NOT NULL |
| doj | DATE | NOT NULL |
| gender | VARCHAR(10) | NOT NULL |
| bsalary | DECIMAL(10,2) | NOT NULL |

## 10. API Documentation
| Operation | Method | Endpoint | Success |
|---|---|---|---|
| Add employee | POST | /api/v1/employees | 201 |
| Display all | GET | /api/v1/employees | 200 |
| Get by ID | GET | /api/v1/employees/{empNo} | 200 |
| Update | PUT | /api/v1/employees/{empNo} | 200 |
| Delete | DELETE | /api/v1/employees/{empNo} | 204 |
| Prefix report | GET | /api/v1/employees/reports/prefix?letter=A | 200 |
| Experience report | GET | /api/v1/employees/reports/experience?years=2 | 200 |
| Salary report | GET | /api/v1/employees/reports/salary?minSalary=25000 | 200 |

Errors: 400 (validation / bad parameter), 404 (employee not found), 500 (unexpected).

## 11. Module Descriptions
- **Registration module** - form with validation to add/update employees.
- **Records module** - table of all employees with Edit and Delete, plus quick letter search.
- **Reports module** - prefix, experience and salary reports.
- **Dashboard module** - total employee count and total basic salary.
- **Exception handling module** - consistent JSON error responses.

## 12. Testing Results
All test cases are listed in `docs/TESTING.md`.

| Test case | Expected | Result |
|---|---|---|
| Add valid employee | 201 + saved row in MySQL | Pass |
| Add empty name / future date / salary <= 0 | 400 with field messages | Pass |
| Get all / get by ID | 200 with JSON | Pass |
| Get unknown ID | 404 "Employee not found" | Pass |
| Update existing employee | 200 with new values | Pass |
| Delete employee | 204, row removed | Pass |
| Prefix / experience / salary reports | 200 with filtered list | Pass |
| Invalid report parameter | 400 with message | Pass |

(Fill in your own observed results and screenshots from the lab before submitting.)

## 13. Conclusion
The system meets the project requirements: it persists data in MySQL, exposes a clean REST API, validates input, handles errors gracefully, and provides a responsive dashboard. The layered design makes it simple to understand and extend.

## 14. Future Enhancements
- Login and role-based security (Spring Security, JWT).
- Pagination and sorting for large data.
- Additional fields: department, designation, email, phone, photo.
- Export reports to PDF/Excel.
- Charts on the dashboard.
- Unit and integration tests (JUnit, Mockito, MockMvc).
- Docker deployment and Swagger/OpenAPI documentation.

## 15. Viva Questions with Answers
1. **What is Spring Boot?** A framework that simplifies Spring development with auto-configuration, starter dependencies and an embedded server (Tomcat), so we can run an app without manual setup.
2. **What is REST?** An architectural style where resources are accessed through URLs and HTTP methods (GET, POST, PUT, DELETE), usually exchanging JSON.
3. **What does @SpringBootApplication do?** Combines @Configuration, @EnableAutoConfiguration and @ComponentScan.
4. **Difference between @Controller and @RestController?** @RestController = @Controller + @ResponseBody; return values are written directly as JSON.
5. **What is JPA and Hibernate?** JPA is the specification for ORM in Java; Hibernate is the implementation Spring Boot uses by default.
6. **What is Spring Data JPA?** A module that generates repository implementations, so CRUD and derived queries need no SQL.
7. **What is a derived query?** A query generated from the method name, e.g. `findByDojBefore` -> `WHERE doj < ?`.
8. **Explain `findByEmpNameStartingWithIgnoreCase`.** Finds employees whose name starts with the given text, ignoring upper/lower case (SQL: `LIKE 'a%'`).
9. **Why use DTO?** To control what data is exposed/accepted, keep validation on the API shape, and separate the API model from the database model.
10. **What does @Valid do?** Triggers Bean Validation on the request body; failures raise `MethodArgumentNotValidException`.
11. **What is @RestControllerAdvice?** A global exception handler for all controllers; it returns custom JSON errors.
12. **What is dependency injection?** Spring creates objects and supplies them where needed (here, via constructors), so classes are loosely coupled.
13. **Why `GenerationType.IDENTITY`?** It uses MySQL AUTO_INCREMENT to generate the primary key.
14. **What does `ddl-auto=update` do?** Hibernate creates/updates tables to match entities without deleting data.
15. **How is experience calculated?** `cutoff = LocalDate.now().minusYears(years)`; employees with `doj` before the cutoff are returned.
16. **Why BigDecimal for salary?** It stores exact decimal values; double/float can give rounding errors.
17. **Which HTTP status codes are used?** 201 create, 200 success, 204 delete, 400 bad request, 404 not found, 500 server error.
18. **What is the Fetch API?** A browser API to make HTTP requests from JavaScript and handle responses with promises/async-await.
19. **Why is the frontend in `static/`?** Spring Boot serves files in `src/main/resources/static` automatically, so no separate web server is needed.
20. **What is @Transactional?** Runs a method in one database transaction; if an error occurs the changes roll back.
