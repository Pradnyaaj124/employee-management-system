package com.abis.ems.controller;

import com.abis.ems.dto.DashboardResponseDTO;
import com.abis.ems.service.DashboardService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping
    public ResponseEntity<DashboardResponseDTO> getDashboardStatistics() {

        DashboardResponseDTO dashboard =
                dashboardService.getDashboardStatistics();

        return ResponseEntity.ok(dashboard);
    }
}