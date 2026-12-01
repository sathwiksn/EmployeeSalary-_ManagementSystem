package com.example.employee.service;

import com.example.employee.dto.EmployeeDTO;

import java.math.BigDecimal;
import java.util.List;

public interface EmployeeService {

    EmployeeDTO addEmployee(EmployeeDTO employeeDTO);

    List<EmployeeDTO> getAllEmployees();

    EmployeeDTO getEmployeeById(Integer empNo);

    EmployeeDTO updateEmployee(Integer empNo, EmployeeDTO employeeDTO);

    void deleteEmployee(Integer empNo);

    List<EmployeeDTO> searchByNamePrefix(String letter);

    List<EmployeeDTO> searchByExperience(int years);

    List<EmployeeDTO> searchBySalary(BigDecimal minSalary);
}
