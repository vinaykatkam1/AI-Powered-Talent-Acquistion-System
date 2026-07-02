package com.ai.aquisition.repository;

import com.ai.aquisition.entity.Application;
import com.ai.aquisition.entity.Candidate;
import com.ai.aquisition.entity.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByCandidate(Candidate candidate);
    List<Application> findByJob(Job job);
    boolean existsByCandidateAndJob(Candidate candidate, Job job);
}
