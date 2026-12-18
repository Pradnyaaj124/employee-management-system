package com.abis.ems.repository;

import com.abis.ems.entity.Department;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DepartmentRepository extends JpaRepository<Department, Long> {

    // Check whether department code already exists
    boolean existsByDepartmentCode(String departmentCode);

}