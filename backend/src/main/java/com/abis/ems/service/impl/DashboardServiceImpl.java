package com.abis.ems.service.impl;

import com.abis.ems.dto.DashboardResponseDTO;
import com.abis.ems.dto.DepartmentEmployeeCountDTO;
import com.abis.ems.mapper.EmployeeMapper;
import com.abis.ems.entity.Department;
import com.abis.ems.repository.DepartmentRepository;
import com.abis.ems.repository.EmployeeRepository;
import com.abis.ems.service.DashboardService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class DashboardServiceImpl implements DashboardService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;

    public DashboardServiceImpl(
            EmployeeRepository employeeRepository,
            DepartmentRepository departmentRepository) {

        this.employeeRepository = employeeRepository;
        this.departmentRepository = departmentRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public DashboardResponseDTO getDashboardStatistics() {

        DashboardResponseDTO dashboard = new DashboardResponseDTO();

        // Total employees
        dashboard.setTotalEmployees(employeeRepository.count());

        // Active employees
        dashboard.setActiveEmployees(
                employeeRepository.countByStatusIgnoreCase("Active"));

        // Inactive employees
        dashboard.setInactiveEmployees(
                employeeRepository.countByStatusIgnoreCase("Inactive"));

        // Total departments
        dashboard.setTotalDepartments(departmentRepository.count());

        // Five most recently joined employees
        dashboard.setRecentJoiners(
                employeeRepository.findTop5ByOrderByJoiningDateDesc()
                        .stream()
                        .map(EmployeeMapper::toResponseDTO)
                        .toList()
        );

        // Department-wise employee distribution
        List<DepartmentEmployeeCountDTO> distribution =
                departmentRepository.findAll()
                        .stream()
                        .map(department -> {

                            DepartmentEmployeeCountDTO dto =
                                    new DepartmentEmployeeCountDTO();

                            dto.setDepartmentName(department.getDepartmentName());

                            long count = employeeRepository
                                    .countByDepartment_Id(department.getId());

                            dto.setEmployeeCount(count);

                            return dto;
                        })
                        .toList();

        dashboard.setDepartmentDistribution(distribution);

        return dashboard;
    }
}