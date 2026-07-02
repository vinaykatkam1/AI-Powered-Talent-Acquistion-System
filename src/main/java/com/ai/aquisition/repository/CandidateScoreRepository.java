package com.ai.aquisition.repository;

import com.ai.aquisition.entity.Application;
import com.ai.aquisition.entity.CandidateScore;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CandidateScoreRepository extends JpaRepository<CandidateScore, Long> {
    Optional<CandidateScore> findByApplication(Application application);
}
