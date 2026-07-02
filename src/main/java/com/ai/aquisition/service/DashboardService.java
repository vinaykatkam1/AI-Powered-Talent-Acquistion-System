package com.ai.aquisition.service;

import com.ai.aquisition.entity.Application;
import com.ai.aquisition.repository.ApplicationRepository;
import com.ai.aquisition.repository.CandidateRepository;
import com.ai.aquisition.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class DashboardService {
    @Autowired
    private JobRepository jobRepository;
    @Autowired
    private CandidateRepository candidateRepository;
    @Autowired
    private ApplicationRepository applicationRepository;

    public Map<String, Object> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalJobs", jobRepository.count());
        stats.put("totalCandidates", candidateRepository.count());
        stats.put("totalApplications", applicationRepository.count());

        List<Application> allApplications = applicationRepository.findAll();
        long shortlisted = allApplications.stream()
                .filter(app -> app.getStatus() == Application.ApplicationStatus.SHORTLISTED)
                .count();
        long rejected = allApplications.stream()
                .filter(app -> app.getStatus() == Application.ApplicationStatus.REJECTED)
                .count();
        stats.put("shortlisted", shortlisted);
        stats.put("rejected", rejected);

        return stats;
    }
}
