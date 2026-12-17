
package com.abis.ems.mapper;

import com.abis.ems.dto.EmployeeRequestDTO;
import com.abis.ems.dto.EmployeeResponseDTO;
import com.abis.ems.entity.Department;
import com.abis.ems.entity.Employee;

public class EmployeeMapper
{

    // Request DTO into Employee Entity
    public static Employee toEntity(EmployeeRequestDTO dto) {

        Employee employee = new Employee();

        employee.setEmployeeCode(dto.getEmployeeCode());
        employee.setFullName(dto.getFullName());
        employee.setEmail(dto.getEmail());
        employee.setPhone(dto.getPhone());
        employee.setDateOfBirth(dto.getDateOfBirth());
        employee.setJoiningDate(dto.getJoiningDate());
        employee.setDesignation(dto.getDesignation());
        employee.setEmploymentType(dto.getEmploymentType());
        employee.setStatus(dto.getStatus());

        Department department = new Department();
        department.setId(dto.getDepartmentId());

        employee.setDepartment(department);

        return employee;
    }

    // Employee Entity into Response DTO
    public static EmployeeResponseDTO toResponseDTO(Employee employee) {

        EmployeeResponseDTO dto = new EmployeeResponseDTO();

        dto.setId(employee.getId());
        dto.setEmployeeCode(employee.getEmployeeCode());
        dto.setFullName(employee.getFullName());
        dto.setEmail(employee.getEmail());
        dto.setPhone(employee.getPhone());
        dto.setDateOfBirth(employee.getDateOfBirth());
        dto.setJoiningDate(employee.getJoiningDate());
        dto.setDesignation(employee.getDesignation());
        dto.setEmploymentType(employee.getEmploymentType());
        dto.setStatus(employee.getStatus());

        dto.setDepartmentId(employee.getDepartment().getId());
        dto.setDepartmentName(employee.getDepartment().getDepartmentName());

        return dto;
    }
}
