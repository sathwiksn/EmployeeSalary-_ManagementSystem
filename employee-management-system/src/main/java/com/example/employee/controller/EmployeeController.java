package com.example.employee.controller;

import com.example.employee.dto.EmployeeDTO;
import com.example.employee.service.EmployeeService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // POST /api/v1/employees  -> 201 Created
    @PostMapping
    public ResponseEntity<EmployeeDTO> addEmployee(@Valid @RequestBody EmployeeDTO employeeDTO) {
        return ResponseEntity.status(HttpStatus.CREATED).body(employeeService.addEmployee(employeeDTO));
    }

    // GET /api/v1/employees  -> 200 OK
    @GetMapping
    public ResponseEntity<List<EmployeeDTO>> getAllEmployees() {
        return ResponseEntity.ok(employeeService.getAllEmployees());
    }

    // GET /api/v1/employees/{empNo}  -> 200 OK
    @GetMapping("/{empNo}")
    public ResponseEntity<EmployeeDTO> getEmployeeById(@PathVariable("empNo") Integer empNo) {
        return ResponseEntity.ok(employeeService.getEmployeeById(empNo));
    }

    // PUT /api/v1/employees/{empNo}  -> 200 OK
    @PutMapping("/{empNo}")
    public ResponseEntity<EmployeeDTO> updateEmployee(@PathVariable("empNo") Integer empNo,
                                                      @Valid @RequestBody EmployeeDTO employeeDTO) {
        return ResponseEntity.ok(employeeService.updateEmployee(empNo, employeeDTO));
    }

    // DELETE /api/v1/employees/{empNo}  -> 204 No Content
    @DeleteMapping("/{empNo}")
    public ResponseEntity<Void> deleteEmployee(@PathVariable("empNo") Integer empNo) {
        employeeService.deleteEmployee(empNo);
        return ResponseEntity.noContent().build();
    }

    // GET /api/v1/employees/reports/prefix?letter=A
    @GetMapping("/reports/prefix")
    public ResponseEntity<List<EmployeeDTO>> prefixReport(@RequestParam("letter") String letter) {
        return ResponseEntity.ok(employeeService.searchByNamePrefix(letter));
    }

    // GET /api/v1/employees/reports/experience?years=2
    @GetMapping("/reports/experience")
    public ResponseEntity<List<EmployeeDTO>> experienceReport(@RequestParam("years") int years) {
        return ResponseEntity.ok(employeeService.searchByExperience(years));
    }

    // GET /api/v1/employees/reports/salary?minSalary=25000
    @GetMapping("/reports/salary")
    public ResponseEntity<List<EmployeeDTO>> salaryReport(@RequestParam("minSalary") BigDecimal minSalary) {
        return ResponseEntity.ok(employeeService.searchBySalary(minSalary));
    }
}
