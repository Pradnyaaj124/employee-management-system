
package com.abis.ems.service.impl;

import com.abis.ems.dto.DepartmentRequestDTO;
import com.abis.ems.dto.DepartmentResponseDTO;
import com.abis.ems.entity.Department;
import com.abis.ems.exception.DuplicateResourceException;
import com.abis.ems.mapper.DepartmentMapper;
import com.abis.ems.repository.DepartmentRepository;
import com.abis.ems.repository.EmployeeRepository;
import com.abis.ems.service.DepartmentService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class DepartmentServiceImpl implements DepartmentService {

    private final DepartmentRepository departmentRepository;
    private final EmployeeRepository employeeRepository;

    // Constructor injection
    public DepartmentServiceImpl(
            DepartmentRepository departmentRepository,
            EmployeeRepository employeeRepository) {

        this.departmentRepository = departmentRepository;
        this.employeeRepository = employeeRepository;
    }

    // Add Department
    @Override
    public DepartmentResponseDTO addDepartment(DepartmentRequestDTO dto) {

        // Check for duplicate department code
        if (departmentRepository.existsByDepartmentCode(dto.getDepartmentCode())) {
            throw new DuplicateResourceException(
                    "Department code already exists: " + dto.getDepartmentCode());
        }

        // Convert DTO into Entity
        Department department = DepartmentMapper.toEntity(dto);

        // Save department
        Department savedDepartment = departmentRepository.save(department);

        // Convert saved entity into Response DTO
        DepartmentResponseDTO response =
                DepartmentMapper.toResponseDTO(savedDepartment);

        response.setEmployeeCount(0L);

        return response;
    }

    // Get All Departments
    @Override
    @Transactional(readOnly = true)
    public List<DepartmentResponseDTO> getAllDepartments() {

        return departmentRepository.findAll()
                .stream()
                .map(department -> {

                    DepartmentResponseDTO dto =
                            DepartmentMapper.toResponseDTO(department);

                    // Calculate employees in this department
                    long count = employeeRepository.countByDepartment_Id(
                            department.getId());

                    dto.setEmployeeCount(count);

                    return dto;
                })
                .toList();
    }

    // Get Department By ID
    @Override
    @Transactional(readOnly = true)
    public DepartmentResponseDTO getDepartmentById(Long id) {

        Department department = departmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Department not found with id: " + id));

        DepartmentResponseDTO dto =
                DepartmentMapper.toResponseDTO(department);

        long count = employeeRepository.countByDepartment_Id(id);

        dto.setEmployeeCount(count);

        return dto;
    }

    // Update Department
    @Override
    public DepartmentResponseDTO updateDepartment(
            Long id, DepartmentRequestDTO dto) {

        Department existingDepartment = departmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Department not found with id: " + id));

        // Check duplicate department code
        if (departmentRepository.existsByDepartmentCode(dto.getDepartmentCode())
                && !existingDepartment.getDepartmentCode()
                .equals(dto.getDepartmentCode())) {

            throw new DuplicateResourceException(
                    "Department code already exists: " + dto.getDepartmentCode());
        }

        // Update department fields
        existingDepartment.setDepartmentCode(dto.getDepartmentCode());
        existingDepartment.setDepartmentName(dto.getDepartmentName());
        existingDepartment.setDescription(dto.getDescription());
        existingDepartment.setStatus(dto.getStatus());

        Department updatedDepartment =
                departmentRepository.save(existingDepartment);

        DepartmentResponseDTO response =
                DepartmentMapper.toResponseDTO(updatedDepartment);

        long count = employeeRepository.countByDepartment_Id(id);

        response.setEmployeeCount(count);

        return response;
    }

    // Delete Department
    @Override
    public void deleteDepartment(Long id) {

        Department department = departmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Department not found with id: " + id));

        // Prevent deletion if employees belong to this department
        long employeeCount = employeeRepository.countByDepartment_Id(id);

        if (employeeCount > 0) {
            throw new IllegalStateException(
                    "Cannot delete department because employees are assigned to it");
        }

        departmentRepository.delete(department);
    }
}
