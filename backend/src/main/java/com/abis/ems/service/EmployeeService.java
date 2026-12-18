
package com.abis.ems.service;

import com.abis.ems.dto.EmployeeRequestDTO;
import com.abis.ems.dto.EmployeeResponseDTO;
import org.springframework.data.domain.Page;

import java.util.List;

public interface EmployeeService {

    // Add Employee
    EmployeeResponseDTO addEmployee(EmployeeRequestDTO employee);

    // Get All Employees
    List<EmployeeResponseDTO> getAllEmployees();

    // Get Employee By ID
    EmployeeResponseDTO getEmployeeById(Long id);

    // Update Employee
    EmployeeResponseDTO updateEmployee(Long id, EmployeeRequestDTO employee);

    // Delete Employee
    void deleteEmployee(Long id);

    // Search employees by name or employee code
    List<EmployeeResponseDTO> searchEmployees(String keyword);

    // Filter employees by department ID
    List<EmployeeResponseDTO> getEmployeesByDepartment(Long departmentId);

    // Filter employees by status
    List<EmployeeResponseDTO> getEmployeesByStatus(String status);

    // Sort employees by joining date (ascending)
    List<EmployeeResponseDTO> getEmployeesSortedByJoiningDateAsc();

    // Sort employees by joining date (descending)
    List<EmployeeResponseDTO> getEmployeesSortedByJoiningDateDesc();

    // Get employees with pagination
    Page<EmployeeResponseDTO> getAllEmployeesPaginated(int page, int size);
}
