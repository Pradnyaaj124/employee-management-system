package com.abis.ems.repository;

import com.abis.ems.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.List;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    // Check whether employee code already exists
    boolean existsByEmployeeCode(String employeeCode);

    // Check whether email already exists
    boolean existsByEmail(String email);

    // Count employees belonging to a particular department
    long countByDepartment_Id(Long departmentId);

    // Search employees by name or employee code
    List<Employee> findByFullNameContainingIgnoreCaseOrEmployeeCodeContainingIgnoreCase(
            String fullName, String employeeCode);

    // Find employees by department ID
    List<Employee> findByDepartment_Id(Long departmentId);

    // Find employees by status
    List<Employee> findByStatusIgnoreCase(String status);

    // Sort employees by joining date (oldest first)
    List<Employee> findAllByOrderByJoiningDateAsc();

    // Sort employees by joining date (newest first)
    List<Employee> findAllByOrderByJoiningDateDesc();

    // Retrieve employees with pagination
    Page<Employee> findAll(Pageable pageable);

    // Count all employees
    long count();

    // Count employees by status
    long countByStatusIgnoreCase(String status);

    // Get the 5 most recently joined employees
    List<Employee> findTop5ByOrderByJoiningDateDesc();


}
