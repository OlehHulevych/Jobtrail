package com.huleych.jobtrail.insights.infrastructure.repository;

import com.huleych.jobtrail.insights.domain.entity.CvReview;

import java.util.Optional;
import java.util.UUID;

public interface CvReviewRepository {

    CvReview save(CvReview cvReview);
    Optional<CvReview> findByCvId(UUID cvId);

}
