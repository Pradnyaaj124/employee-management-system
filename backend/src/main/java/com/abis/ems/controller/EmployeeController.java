
package com.abis.ems.controller;

import com.abis.ems.dto.EmployeeRequestDTO;
import com.abis.ems.dto.EmployeeResponseDTO;
import com.abis.ems.service.EmployeeService;

import jakarta.validation.Valid;

import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // Add Employee
    @PostMapping
    public ResponseEntity<EmployeeResponseDTO> addEmployee(
            @Valid @RequestBody EmployeeRequestDTO employee) {

        EmployeeResponseDTO savedEmployee =
                employeeService.addEmployee(employee);

        return new ResponseEntity<>(
                savedEmployee,
                HttpStatus.CREATED
        );
    }

    // Get All Employees
    @GetMapping
    public ResponseEntity<List<EmployeeResponseDTO>> getAllEmployees() {

        List<EmployeeResponseDTO> employees =
                employeeService.getAllEmployees();

        return ResponseEntity.ok(employees);
    }

    // Get Employee By ID
    @GetMapping("/{id}")
    public ResponseEntity<EmployeeResponseDTO> getEmployeeById(
            @PathVariable Long id) {

        EmployeeResponseDTO employee =
                employeeService.getEmployeeById(id);

        return ResponseEntity.ok(employee);
    }

    // Update Employee
    @PutMapping("/{id}")
    public ResponseEntity<EmployeeResponseDTO> updateEmployee(
            @PathVariable Long id,
            @Valid @RequestBody EmployeeRequestDTO employee) {

        EmployeeResponseDTO updatedEmployee =
                employeeService.updateEmployee(id, employee);

        return ResponseEntity.ok(updatedEmployee);
    }

    // Delete Employee
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEmployee(@PathVariable Long id) {

        employeeService.deleteEmployee(id);

        return ResponseEntity.noContent().build();
    }


    // Search Employees by Name or Employee Code
    @GetMapping("/search")
    public ResponseEntity<List<EmployeeResponseDTO>> searchEmployees(
            @RequestParam String keyword) {

        List<EmployeeResponseDTO> employees =
                employeeService.searchEmployees(keyword);

        return ResponseEntity.ok(employees);
    }


    // Filter Employees by Department ID
    @GetMapping("/department/{departmentId}")
    public ResponseEntity<List<EmployeeResponseDTO>> getEmployeesByDepartment(
            @PathVariable Long departmentId) {

        List<EmployeeResponseDTO> employees =
                employeeService.getEmployeesByDepartment(departmentId);

        return ResponseEntity.ok(employees);
    }


    // Filter Employees by Status
    @GetMapping("/status/{status}")
    public ResponseEntity<List<EmployeeResponseDTO>> getEmployeesByStatus(
            @PathVariable String status) {

        List<EmployeeResponseDTO> employees =
                employeeService.getEmployeesByStatus(status);

        return ResponseEntity.ok(employees);
    }


    // Sort Employees by Joining Date - Ascending
    @GetMapping("/sort/ascending")
    public ResponseEntity<List<EmployeeResponseDTO>> sortEmployeesAscending() {

        List<EmployeeResponseDTO> employees =
                employeeService.getEmployeesSortedByJoiningDateAsc();

        return ResponseEntity.ok(employees);
    }

    // Sort Employees by Joining Date - Descending
    @GetMapping("/sort/descending")
    public ResponseEntity<List<EmployeeResponseDTO>> sortEmployeesDescending() {

        List<EmployeeResponseDTO> employees =
                employeeService.getEmployeesSortedByJoiningDateDesc();

        return ResponseEntity.ok(employees);
    }


    // Get Employees with Pagination
    @GetMapping("/paginated")
    public ResponseEntity<Page<EmployeeResponseDTO>> getAllEmployeesPaginated(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {

        Page<EmployeeResponseDTO> employees =
                employeeService.getAllEmployeesPaginated(page, size);

        return ResponseEntity.ok(employees);
    }

}
