package com.example.employee.repository;

import com.example.employee.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/**
 * Spring Data JPA writes the implementation automatically.
 * Method names are converted into SQL queries (derived queries).
 */
@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Integer> {

    // WHERE LOWER(emp_name) LIKE 'a%'  -> names starting with the letter, ignoring upper/lower case
    List<Employee> findByEmpNameStartingWithIgnoreCase(String letter);

    // WHERE doj < cutoffDate -> employees who joined before the given date
    List<Employee> findByDojBefore(LocalDate cutoffDate);

    // WHERE bsalary >= salary -> employees earning at least the given salary
    List<Employee> findByBsalaryGreaterThanEqual(BigDecimal salary);
}
