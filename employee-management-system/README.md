# Employee Management System
Spring Boot REST API + MySQL + HTML + Bootstrap 5 + Vanilla JavaScript

## 1. Software you need
| Software | Version | Check with |
|---|---|---|
| JDK | 17 or newer (21 also works) | `java -version` |
| MySQL Server | 8.x | `mysql --version` |
| IDE | Spring Tool Suite (STS), Eclipse, IntelliJ IDEA or VS Code | - |
| Maven | Not required separately - STS/IntelliJ/Eclipse have it built in | - |

Internet is needed on first run (Maven downloads dependencies; the page loads Bootstrap from a CDN).

## 2. Step-by-step run guide
1. **Extract** the zip. You get the folder `employee-management-system`.
2. **Start MySQL** (Windows: Services -> MySQL80 -> Start, or open MySQL Workbench).
3. **Create the database** (choose one):
   - Automatic: do nothing. The URL in `application.properties` has `createDatabaseIfNotExist=true`.
   - Manual: open MySQL Workbench / command line and run `sql/employee_db.sql`
     (command line: `mysql -u root -p < sql/employee_db.sql`).
     The script also inserts 4 sample employees for a quick demo.
4. **Set your MySQL password** in `src/main/resources/application.properties`:
   ```
   spring.datasource.username=root
   spring.datasource.password=YOUR_PASSWORD
   ```
5. **Import into your IDE**
   - STS / Eclipse: `File -> Import -> Maven -> Existing Maven Projects` -> select the extracted folder -> Finish. Wait until the bottom-right progress bar finishes downloading dependencies.
   - IntelliJ: `File -> Open` -> select the folder (or its `pom.xml`) -> "Open as Project" -> wait for Maven import.
6. **Run**: open `EmployeeApplication.java` -> right-click -> `Run As -> Spring Boot App` (STS) / `Run 'EmployeeApplication'` (IntelliJ).
   - Or from a terminal with Maven installed: `mvn spring-boot:run`
7. Wait for the console line: `Started EmployeeApplication in ... seconds`.
8. **Open the browser**: http://localhost:8080/
9. **Test** Add, Edit, Delete, Name Prefix, Experience and Salary reports.

## 3. Common problems
| Problem | Fix |
|---|---|
| `Access denied for user 'root'` | Wrong password in `application.properties` |
| `Communications link failure` | MySQL is not running or not on port 3306 |
| `Port 8080 was already in use` | Add `server.port=8081` to `application.properties` and open `localhost:8081` |
| Red errors on `jakarta...` imports | Project not imported as Maven project, or JDK < 17. Right-click project -> Maven -> Update Project |
| Page looks unstyled | No internet (Bootstrap loads from CDN) |
| Whitelabel Error Page at `/` | Make sure you opened `localhost:8080/`, and `index.html` is inside `src/main/resources/static/` |

## 4. Folder structure
```
employee-management-system/
├── pom.xml
├── sql/employee_db.sql
├── docs/ (TESTING.md, PROJECT_DOCUMENTATION.md)
└── src/main/
    ├── java/com/example/employee/
    │   ├── EmployeeApplication.java
    │   ├── controller/EmployeeController.java
    │   ├── service/EmployeeService.java, EmployeeServiceImpl.java
    │   ├── repository/EmployeeRepository.java
    │   ├── entity/Employee.java
    │   ├── dto/EmployeeDTO.java
    │   └── exception/ResourceNotFoundException.java, GlobalExceptionHandler.java
    └── resources/
        ├── application.properties
        └── static/ index.html, css/style.css, js/app.js
```
See `docs/TESTING.md` for Postman tests and `docs/PROJECT_DOCUMENTATION.md` for the report and viva questions.
