-- ABIS Workforce ERP - Employee Management System
-- MySQL database schema
-- This script creates the database and the Department and Employee tables.

CREATE DATABASE IF NOT EXISTS employee_management_system;
USE employee_management_system;

CREATE TABLE IF NOT EXISTS departments (
    id BIGINT NOT NULL AUTO_INCREMENT,
    department_code VARCHAR(20) NOT NULL,
    department_name VARCHAR(100) NOT NULL,
    description VARCHAR(255),
    status VARCHAR(20) NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_departments_department_code UNIQUE (department_code)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS employees (
    id BIGINT NOT NULL AUTO_INCREMENT,
    employee_code VARCHAR(20) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(15),
    date_of_birth DATE,
    joining_date DATE NOT NULL,
    designation VARCHAR(100) NOT NULL,
    employment_type VARCHAR(30) NOT NULL,
    status VARCHAR(20) NOT NULL,
    department_id BIGINT NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_employees_employee_code UNIQUE (employee_code),
    CONSTRAINT uk_employees_email UNIQUE (email),
    CONSTRAINT fk_employees_department
        FOREIGN KEY (department_id)
        REFERENCES departments (id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    INDEX idx_employees_department_id (department_id),
    INDEX idx_employees_status (status),
    INDEX idx_employees_full_name (full_name)
) ENGINE=InnoDB;

-- Relationship:
-- One department can have many employees.
-- Each employee belongs to one department.
