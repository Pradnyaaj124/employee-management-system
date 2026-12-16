package com.abis.ems.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "departments")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class Department
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false, length = 20)
    private String departmentCode;

    @Column(nullable = false, length = 100)
    private String departmentName;

    @Column(length = 255)
    private String description;

    @Column(nullable = false, length = 20)
    private String status;
}
