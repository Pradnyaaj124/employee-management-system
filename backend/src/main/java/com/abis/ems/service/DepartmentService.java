
package com.abis.ems.service;

import com.abis.ems.dto.DepartmentRequestDTO;
import com.abis.ems.dto.DepartmentResponseDTO;

import java.util.List;

public interface DepartmentService {

    // Add a new department
    DepartmentResponseDTO addDepartment(DepartmentRequestDTO department);

    // Retrieve all departments
    List<DepartmentResponseDTO> getAllDepartments();

    // Retrieve department by ID
    DepartmentResponseDTO getDepartmentById(Long id);

    // Update an existing department
    DepartmentResponseDTO updateDepartment(Long id, DepartmentRequestDTO department);

    // Delete department by ID
    void deleteDepartment(Long id);

}
