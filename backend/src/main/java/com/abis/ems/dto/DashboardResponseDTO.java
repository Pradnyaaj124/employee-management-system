package com.abis.ems.dto;

import java.util.List;

public class DashboardResponseDTO {

    private long totalEmployees;
    private long activeEmployees;

    public long getTotalEmployees() {
        return totalEmployees;
    }

    public void setTotalEmployees(long totalEmployees) {
        this.totalEmployees = totalEmployees;
    }

    public long getActiveEmployees() {
        return activeEmployees;
    }

    public void setActiveEmployees(long activeEmployees) {
        this.activeEmployees = activeEmployees;
    }

    public long getInactiveEmployees() {
        return inactiveEmployees;
    }

    public void setInactiveEmployees(long inactiveEmployees) {
        this.inactiveEmployees = inactiveEmployees;
    }

    public long getTotalDepartments() {
        return totalDepartments;
    }

    public void setTotalDepartments(long totalDepartments) {
        this.totalDepartments = totalDepartments;
    }

    public List<EmployeeResponseDTO> getRecentJoiners() {
        return recentJoiners;
    }

    public void setRecentJoiners(List<EmployeeResponseDTO> recentJoiners) {
        this.recentJoiners = recentJoiners;
    }

    private long inactiveEmployees;
    private long totalDepartments;

    private List<EmployeeResponseDTO> recentJoiners;

    public List<DepartmentEmployeeCountDTO> getDepartmentDistribution() {
        return departmentDistribution;
    }

    public void setDepartmentDistribution(List<DepartmentEmployeeCountDTO> departmentDistribution) {
        this.departmentDistribution = departmentDistribution;
    }

    private List<DepartmentEmployeeCountDTO> departmentDistribution;

}