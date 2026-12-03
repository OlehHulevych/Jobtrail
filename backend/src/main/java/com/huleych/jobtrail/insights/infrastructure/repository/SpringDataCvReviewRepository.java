package com.huleych.jobtrail.insights.infrastructure.repository;

import com.huleych.jobtrail.insights.domain.entity.CvReview;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface SpringDataCvReviewRepository extends JpaRepository<CvReview, UUID> {
    Optional<CvReview> findByCvId(UUID cvId);
}
