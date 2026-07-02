package com.ai.aquisition.service;

import com.ai.aquisition.entity.Candidate;
import com.ai.aquisition.repository.CandidateRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CandidateService {
    @Autowired
    private CandidateRepository candidateRepository;

    public List<Candidate> getAllCandidates() {
        return candidateRepository.findAll();
    }

    public Candidate getCandidateById(Long id) {
        return candidateRepository.findById(id).orElseThrow(() -> new RuntimeException("Candidate not found"));
    }

    public Candidate updateCandidate(Long id, Candidate candidateDetails) {
        Candidate candidate = candidateRepository.findById(id).orElseThrow(() -> new RuntimeException("Candidate not found"));
        candidate.setFullName(candidateDetails.getFullName());
        candidate.setPhone(candidateDetails.getPhone());
        candidate.setAddress(candidateDetails.getAddress());
        candidate.setEducation(candidateDetails.getEducation());
        candidate.setYearsOfExperience(candidateDetails.getYearsOfExperience());
        candidate.setSkills(candidateDetails.getSkills());
        return candidateRepository.save(candidate);
    }
}
