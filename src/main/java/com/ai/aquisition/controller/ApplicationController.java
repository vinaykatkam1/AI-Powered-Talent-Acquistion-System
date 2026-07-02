package com.ai.aquisition.controller;

import com.ai.aquisition.entity.Application;
import com.ai.aquisition.service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "http://localhost:5173")
public class ApplicationController {
    @Autowired
    private ApplicationService applicationService;

    @GetMapping
    public ResponseEntity<List<Application>> getAllApplications() {
        return ResponseEntity.ok(applicationService.getAllApplications());
    }

    @GetMapping("/candidate/{candidateId}")
    public ResponseEntity<List<Application>> getApplicationsByCandidateId(@PathVariable Long candidateId) {
        return ResponseEntity.ok(applicationService.getApplicationsByCandidateId(candidateId));
    }

    @GetMapping("/job/{jobId}")
    public ResponseEntity<List<Application>> getApplicationsByJobId(@PathVariable Long jobId) {
        return ResponseEntity.ok(applicationService.getApplicationsByJobId(jobId));
    }

    @PostMapping("/apply")
    public ResponseEntity<Application> applyForJob(@RequestBody Map<String, Long> request) {
        Long candidateId = request.get("candidateId");
        Long jobId = request.get("jobId");
        return ResponseEntity.ok(applicationService.applyForJob(candidateId, jobId));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Application> updateApplicationStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {
        Application.ApplicationStatus status = Application.ApplicationStatus.valueOf(request.get("status"));
        return ResponseEntity.ok(applicationService.updateApplicationStatus(id, status));
    }
}
