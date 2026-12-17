
package com.abis.ems.service;

import com.abis.ems.dto.EmployeeRequestDTO;
import com.abis.ems.dto.EmployeeResponseDTO;

import java.util.List;

public interface EmployeeService {

    EmployeeResponseDTO addEmployee(EmployeeRequestDTO employee);

    List<EmployeeResponseDTO> getAllEmployees();

    EmployeeResponseDTO getEmployeeById(Long id);

    EmployeeResponseDTO updateEmployee(Long id, EmployeeRequestDTO employee);

    void deleteEmployee(Long id);
}
