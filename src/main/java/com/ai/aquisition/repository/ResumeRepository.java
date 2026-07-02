package com.ai.aquisition.repository;

import com.ai.aquisition.entity.Candidate;
import com.ai.aquisition.entity.Resume;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ResumeRepository extends JpaRepository<Resume, Long> {
    Optional<Resume> findByCandidate(Candidate candidate);
}
