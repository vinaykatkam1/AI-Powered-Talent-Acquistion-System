package com.ai.aquisition.controller;

import com.ai.aquisition.entity.Resume;
import com.ai.aquisition.service.ResumeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@RestController
@RequestMapping("/api/resumes")
@CrossOrigin(origins = "http://localhost:5173")
public class ResumeController {
    @Autowired
    private ResumeService resumeService;

    @PostMapping("/upload/{candidateId}")
    public ResponseEntity<Resume> uploadResume(
            @PathVariable Long candidateId,
            @RequestParam("file") MultipartFile file) throws IOException {
        return ResponseEntity.ok(resumeService.uploadResume(candidateId, file));
    }

    @GetMapping("/candidate/{candidateId}")
    public ResponseEntity<Resume> getResumeByCandidateId(@PathVariable Long candidateId) {
        return ResponseEntity.ok(resumeService.getResumeByCandidateId(candidateId));
    }
}
