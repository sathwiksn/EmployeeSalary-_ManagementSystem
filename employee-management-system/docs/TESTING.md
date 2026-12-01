# Testing Guide (Postman + MySQL)

Base URL: `http://localhost:8080/api/v1/employees`
In Postman, for POST/PUT choose `Body -> raw -> JSON`.
Sample responses below are examples; your `empNo` and dates will differ.

## 1. POST - Add employee  (expected 201 Created)
`POST /api/v1/employees`
```json
{
  "empName": "Anita Rao",
  "doj": "2022-06-10",
  "gender": "Female",
  "bsalary": 45000.00
}
```
Response:
```json
{
  "empNo": 1,
  "empName": "Anita Rao",
  "doj": "2022-06-10",
  "gender": "Female",
  "bsalary": 45000.00
}
```

## 2. GET - All employees  (200 OK)
`GET /api/v1/employees`
```json
[
  { "empNo": 1, "empName": "Anita Rao", "doj": "2022-06-10", "gender": "Female", "bsalary": 45000.00 },
  { "empNo": 2, "empName": "Arjun Shetty", "doj": "2025-01-15", "gender": "Male", "bsalary": 28000.00 }
]
```

## 3. GET - By ID  (200 OK)
`GET /api/v1/employees/1`
```json
{ "empNo": 1, "empName": "Anita Rao", "doj": "2022-06-10", "gender": "Female", "bsalary": 45000.00 }
```

## 4. PUT - Update  (200 OK)
`PUT /api/v1/employees/1`
```json
{
  "empName": "Anita Rao",
  "doj": "2022-06-10",
  "gender": "Female",
  "bsalary": 52000.00
}
```
Response:
```json
{ "empNo": 1, "empName": "Anita Rao", "doj": "2022-06-10", "gender": "Female", "bsalary": 52000.00 }
```

## 5. DELETE  (204 No Content, empty body)
`DELETE /api/v1/employees/2`

## 6. Prefix report  (200 OK)
`GET /api/v1/employees/reports/prefix?letter=A`
```json
[
  { "empNo": 1, "empName": "Anita Rao", "doj": "2022-06-10", "gender": "Female", "bsalary": 52000.00 }
]
```

## 7. Experience report  (200 OK)
`GET /api/v1/employees/reports/experience?years=2`
Returns employees whose `doj` is before `today - 2 years`.
```json
[
  { "empNo": 1, "empName": "Anita Rao", "doj": "2022-06-10", "gender": "Female", "bsalary": 52000.00 }
]
```

## 8. Salary report  (200 OK)
`GET /api/v1/employees/reports/salary?minSalary=25000`
```json
[
  { "empNo": 1, "empName": "Anita Rao", "doj": "2022-06-10", "gender": "Female", "bsalary": 52000.00 }
]
```

## 9. Validation error  (400 Bad Request)
`POST /api/v1/employees`
```json
{ "empName": "", "doj": "2099-01-01", "gender": "Male", "bsalary": -5 }
```
Response:
```json
{
  "timestamp": "2026-11-30T10:15:30.123",
  "status": 400,
  "error": "Bad Request",
  "message": "Invalid employee details",
  "errors": {
    "empName": "Employee name cannot be empty",
    "doj": "Date of joining cannot be in the future",
    "bsalary": "Basic salary must be greater than zero"
  }
}
```

## 10. Employee not found  (404)
`GET /api/v1/employees/999`
```json
{
  "timestamp": "2026-11-30T10:16:02.456",
  "status": 404,
  "error": "Not Found",
  "message": "Employee not found with empNo: 999"
}
```

## 11. Invalid report parameters  (400)
| Request | message |
|---|---|
| `/reports/prefix?letter=AB` | Invalid report parameter: 'letter' must be a single alphabet character |
| `/reports/experience?years=-1` | Invalid report parameter: 'years' must be between 0 and 100 |
| `/reports/experience?years=abc` | Invalid value 'abc' for parameter 'years' |
| `/reports/salary` (no param) | Invalid report parameter: 'minSalary' is required |

## 12. Verify data directly in MySQL
```sql
USE employee_db;
SHOW TABLES;
DESCRIBE employee;
SELECT * FROM employee;
SELECT * FROM employee WHERE emp_name LIKE 'A%';
SELECT * FROM employee WHERE doj < DATE_SUB(CURDATE(), INTERVAL 2 YEAR);
SELECT * FROM employee WHERE bsalary >= 25000;
```
After Add/Update/Delete in the browser or Postman, run `SELECT * FROM employee;` again to see the change.

## 13. Browser (UI) test checklist
- [ ] Dashboard shows total employee count and total salary
- [ ] Add an employee -> green alert, table updates without reload
- [ ] Submit empty form -> fields turn red, warning alert
- [ ] Future date cannot be selected / is rejected
- [ ] Edit -> form fills, "Update Employee" enabled -> change salary -> Update
- [ ] Delete -> confirmation dialog -> record removed
- [ ] Reset Form clears the form and returns to Add mode
- [ ] Prefix, Experience, Salary reports show correct rows
- [ ] Stop MySQL/app -> red "Cannot connect" or error alert appears
