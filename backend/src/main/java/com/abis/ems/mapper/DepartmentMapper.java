
package com.abis.ems.mapper;

import com.abis.ems.dto.DepartmentRequestDTO;
import com.abis.ems.dto.DepartmentResponseDTO;
import com.abis.ems.entity.Department;

public class DepartmentMapper {

    // Convert Request DTO into Department Entity
    public static Department toEntity(DepartmentRequestDTO dto) {

        Department department = new Department();

        department.setDepartmentCode(dto.getDepartmentCode());
        department.setDepartmentName(dto.getDepartmentName());
        department.setDescription(dto.getDescription());
        department.setStatus(dto.getStatus());

        return department;
    }

    // Convert Department Entity into Response DTO
    public static DepartmentResponseDTO toResponseDTO(Department department) {

        DepartmentResponseDTO dto = new DepartmentResponseDTO();

        dto.setId(department.getId());
        dto.setDepartmentCode(department.getDepartmentCode());
        dto.setDepartmentName(department.getDepartmentName());
        dto.setDescription(department.getDescription());
        dto.setStatus(department.getStatus());

        return dto;
    }
}
