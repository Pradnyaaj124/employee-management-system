package com.abis.ems.service.impl;

import com.abis.ems.dto.EmployeeRequestDTO;
import com.abis.ems.dto.EmployeeResponseDTO;
import com.abis.ems.entity.Department;
import com.abis.ems.entity.Employee;
import com.abis.ems.exception.DuplicateResourceException;
import com.abis.ems.mapper.EmployeeMapper;
import com.abis.ems.repository.DepartmentRepository;
import com.abis.ems.repository.EmployeeRepository;
import com.abis.ems.service.EmployeeService;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;

    public EmployeeServiceImpl(
            EmployeeRepository employeeRepository,
            DepartmentRepository departmentRepository) {

        this.employeeRepository = employeeRepository;
        this.departmentRepository = departmentRepository;
    }

    // Add Employee
    @Override
    public EmployeeResponseDTO addEmployee(EmployeeRequestDTO dto) {

        // Check duplicate employee code
        if (employeeRepository.existsByEmployeeCode(dto.getEmployeeCode())) {
            throw new DuplicateResourceException(
                    "Employee code already exists: " + dto.getEmployeeCode());
        }

        // Check duplicate email
        if (employeeRepository.existsByEmail(dto.getEmail())) {
            throw new DuplicateResourceException(
                    "Email already exists: " + dto.getEmail());
        }

        // Verify department exists
        Department department = departmentRepository.findById(dto.getDepartmentId())
                .orElseThrow(() -> new RuntimeException(
                        "Department not found with id: " + dto.getDepartmentId()));

        // Convert DTO into Entity
        Employee employee = EmployeeMapper.toEntity(dto);
        employee.setDepartment(department);

        // Save employee
        Employee savedEmployee = employeeRepository.save(employee);

        // Convert Entity into Response DTO
        return EmployeeMapper.toResponseDTO(savedEmployee);
    }

    // Get All Employees
    @Override
    @Transactional(readOnly = true)
    public List<EmployeeResponseDTO> getAllEmployees() {

        return employeeRepository.findAll()
                .stream()
                .map(EmployeeMapper::toResponseDTO)
                .toList();
    }

    // Get Employee By ID
    @Override
    @Transactional(readOnly = true)
    public EmployeeResponseDTO getEmployeeById(Long id) {

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Employee not found with id: " + id));

        return EmployeeMapper.toResponseDTO(employee);
    }

    // Update Employee
    @Override
    public EmployeeResponseDTO updateEmployee(Long id, EmployeeRequestDTO dto) {

        // Find existing employee
        Employee existingEmployee = employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Employee not found with id: " + id));

        // Check duplicate employee code
        if (employeeRepository.existsByEmployeeCode(dto.getEmployeeCode())
                && !existingEmployee.getEmployeeCode().equals(dto.getEmployeeCode())) {

            throw new DuplicateResourceException(
                    "Employee code already exists: " + dto.getEmployeeCode());
        }

        // Check duplicate email
        if (employeeRepository.existsByEmail(dto.getEmail())
                && !existingEmployee.getEmail().equals(dto.getEmail())) {

            throw new DuplicateResourceException(
                    "Email already exists: " + dto.getEmail());
        }

        // Verify department exists
        Department department = departmentRepository.findById(dto.getDepartmentId())
                .orElseThrow(() -> new RuntimeException(
                        "Department not found with id: " + dto.getDepartmentId()));

        // Update employee details
        existingEmployee.setEmployeeCode(dto.getEmployeeCode());
        existingEmployee.setFullName(dto.getFullName());
        existingEmployee.setEmail(dto.getEmail());
        existingEmployee.setPhone(dto.getPhone());
        existingEmployee.setDateOfBirth(dto.getDateOfBirth());
        existingEmployee.setJoiningDate(dto.getJoiningDate());
        existingEmployee.setDesignation(dto.getDesignation());
        existingEmployee.setEmploymentType(dto.getEmploymentType());
        existingEmployee.setStatus(dto.getStatus());
        existingEmployee.setDepartment(department);

        // Save updated employee
        Employee updatedEmployee = employeeRepository.save(existingEmployee);

        return EmployeeMapper.toResponseDTO(updatedEmployee);
    }

    // Delete Employee
    @Override
    public void deleteEmployee(Long id) {

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Employee not found with id: " + id));

        employeeRepository.delete(employee);
    }


    // Search Employees by Name or Employee Code
    @Override
    @Transactional(readOnly = true)
    public List<EmployeeResponseDTO> searchEmployees(String keyword) {

        return employeeRepository
                .findByFullNameContainingIgnoreCaseOrEmployeeCodeContainingIgnoreCase(
                        keyword, keyword)
                .stream()
                .map(EmployeeMapper::toResponseDTO)
                .toList();
    }

    // Filter Employees by Department
    @Override
    @Transactional(readOnly = true)
    public List<EmployeeResponseDTO> getEmployeesByDepartment(Long departmentId) {

        return employeeRepository.findByDepartment_Id(departmentId)
                .stream()
                .map(EmployeeMapper::toResponseDTO)
                .toList();
    }

    // Filter Employees by Status
    @Override
    @Transactional(readOnly = true)
    public List<EmployeeResponseDTO> getEmployeesByStatus(String status) {

        return employeeRepository.findByStatusIgnoreCase(status)
                .stream()
                .map(EmployeeMapper::toResponseDTO)
                .toList();
    }

    // Sort Employees by Joining Date - Ascending
    @Override
    @Transactional(readOnly = true)
    public List<EmployeeResponseDTO> getEmployeesSortedByJoiningDateAsc() {

        return employeeRepository.findAllByOrderByJoiningDateAsc()
                .stream()
                .map(EmployeeMapper::toResponseDTO)
                .toList();
    }

    // Sort Employees by Joining Date - Descending
    @Override
    @Transactional(readOnly = true)
    public List<EmployeeResponseDTO> getEmployeesSortedByJoiningDateDesc() {

        return employeeRepository.findAllByOrderByJoiningDateDesc()
                .stream()
                .map(EmployeeMapper::toResponseDTO)
                .toList();
    }

    // Get Employees with Pagination
    @Override
    @Transactional(readOnly = true)
    public Page<EmployeeResponseDTO> getAllEmployeesPaginated(int page, int size) {

        Pageable pageable = PageRequest.of(page, size);

        return employeeRepository.findAll(pageable)
                .map(EmployeeMapper::toResponseDTO);
    }

}
