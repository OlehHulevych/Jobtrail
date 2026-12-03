package com.huleych.jobtrail.insights.infrastructure.repository;

import com.huleych.jobtrail.insights.domain.entity.CvReview;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public class JpaCvReviewRepository implements CvReviewRepository {
    private final SpringDataCvReviewRepository repository;

    public JpaCvReviewRepository(SpringDataCvReviewRepository repository){
        this.repository = repository;
    }

    @Override
    public CvReview save(CvReview cvReview) {
        return repository.save(cvReview);
    }

    @Override
    public Optional<CvReview> findByCvId(UUID cvId) {
        return repository.findByCvId(cvId);
    }
}
