package com.ai.aquisition.service;

import com.ai.aquisition.entity.*;
import com.ai.aquisition.repository.ApplicationRepository;
import com.ai.aquisition.repository.CandidateScoreRepository;
import com.ai.aquisition.repository.ResumeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.regex.Pattern;

@Service
public class ScreeningService {
    @Autowired
    private CandidateScoreRepository candidateScoreRepository;
    @Autowired
    private ApplicationRepository applicationRepository;
    @Autowired
    private ResumeRepository resumeRepository;

    public CandidateScore screenResume(Long applicationId) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        Candidate candidate = application.getCandidate();
        Job job = application.getJob();
        Resume resume = resumeRepository.findByCandidate(candidate).orElse(null);

        if (resume == null || resume.getExtractedText() == null) {
            throw new RuntimeException("Resume not found for candidate");
        }

        String resumeText = resume.getExtractedText().toLowerCase();
        List<String> requiredSkills = parseSkills(job.getRequiredSkills());
        List<String> candidateSkills = parseSkills(candidate.getSkills() != null ? candidate.getSkills() : "");

        List<String> matchedSkills = new ArrayList<>();
        List<String> missingSkills = new ArrayList<>();

        for (String skill : requiredSkills) {
            String normalizedSkill = skill.toLowerCase().trim();
            if (resumeText.contains(normalizedSkill) || candidateSkills.contains(normalizedSkill)) {
                matchedSkills.add(skill);
            } else {
                missingSkills.add(skill);
            }
        }

        int totalSkills = requiredSkills.size();
        int matchCount = matchedSkills.size();
        int score = totalSkills > 0 ? (int) Math.round((double) matchCount / totalSkills * 100) : 0;

        if (candidate.getYearsOfExperience() != null && job.getMinExperience() != null) {
            int expDiff = candidate.getYearsOfExperience() - job.getMinExperience();
            if (expDiff >= 0) {
                score = Math.min(100, score + 10);
            } else {
                score = Math.max(0, score - 10);
            }
        }

        String insights = generateInsights(score, matchedSkills, missingSkills);

        CandidateScore candidateScore = candidateScoreRepository.findByApplication(application)
                .orElse(new CandidateScore());
        candidateScore.setApplication(application);
        candidateScore.setScore(score);
        candidateScore.setMatchedSkills(String.join(", ", matchedSkills));
        candidateScore.setMissingSkills(String.join(", ", missingSkills));
        candidateScore.setInsights(insights);

        return candidateScoreRepository.save(candidateScore);
    }

    private List<String> parseSkills(String skillsString) {
        if (skillsString == null || skillsString.isEmpty()) {
            return Collections.emptyList();
        }
        return Arrays.asList(skillsString.split(","));
    }

    private String generateInsights(int score, List<String> matchedSkills, List<String> missingSkills) {
        StringBuilder insights = new StringBuilder();
        if (score >= 70) {
            insights.append("Excellent match! This candidate has most of the required skills. Recommendation: SHORTLIST.");
        } else if (score >= 40) {
            insights.append("Moderate match. Consider holding for further review. Recommendation: HOLD.");
        } else {
            insights.append("Limited match with required skills. Recommendation: REJECT.");
        }

        if (!matchedSkills.isEmpty()) {
            insights.append("\nMatched Skills: ").append(String.join(", ", matchedSkills));
        }
        if (!missingSkills.isEmpty()) {
            insights.append("\nMissing Skills: ").append(String.join(", ", missingSkills));
        }

        return insights.toString();
    }

    public CandidateScore getScoreByApplicationId(Long applicationId) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        return candidateScoreRepository.findByApplication(application).orElse(null);
    }
}
