package com.ai.aquisition.controller;

import com.ai.aquisition.entity.CandidateScore;
import com.ai.aquisition.service.ScreeningService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/screening")
@CrossOrigin(origins = "http://localhost:5173")
public class ScreeningController {
    @Autowired
    private ScreeningService screeningService;

    @PostMapping("/application/{applicationId}")
    public ResponseEntity<CandidateScore> screenResume(@PathVariable Long applicationId) {
        return ResponseEntity.ok(screeningService.screenResume(applicationId));
    }

    @GetMapping("/application/{applicationId}")
    public ResponseEntity<CandidateScore> getScoreByApplicationId(@PathVariable Long applicationId) {
        return ResponseEntity.ok(screeningService.getScoreByApplicationId(applicationId));
    }
}
