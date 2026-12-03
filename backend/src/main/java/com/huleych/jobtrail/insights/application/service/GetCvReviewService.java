package com.huleych.jobtrail.insights.application.service;

import com.huleych.jobtrail.identity.domain.entity.CvDocument;
import com.huleych.jobtrail.identity.domain.exceptions.CvDocumentNotFoundException;
import com.huleych.jobtrail.identity.domain.exceptions.NotCvDocumentOwnerException;
import com.huleych.jobtrail.identity.infrastructure.repository.CvDocumentRepository;
import com.huleych.jobtrail.insights.infrastructure.repository.CvReviewRepository;
import com.huleych.jobtrail.insights.web.response.CvReviewResponse;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.UUID;

@Service
public class GetCvReviewService {
    private final CvDocumentRepository cvDocumentRepository;
    private final CvReviewRepository cvReviewRepository;

    public GetCvReviewService(CvDocumentRepository cvDocumentRepository, CvReviewRepository cvReviewRepository) {
        this.cvDocumentRepository = cvDocumentRepository;
        this.cvReviewRepository = cvReviewRepository;
    }

    public Optional<CvReviewResponse> execute(UUID userId, UUID cvId) {
        if (userId == null) throw new IllegalArgumentException("User id is required");
        if (cvId == null) throw new IllegalArgumentException("Cv id is required");

        CvDocument cvDocument = cvDocumentRepository.findById(cvId).orElse(null);
        if (cvDocument == null) throw new CvDocumentNotFoundException(cvId);
        if (!cvDocument.getUser().getId().equals(userId)) throw new NotCvDocumentOwnerException(userId, cvId);

        return cvReviewRepository.findByCvId(cvId)
                .map(review -> new CvReviewResponse(review.getId(), review.getCvId(), review.getSummary(), review.getSkills(),
                        review.getExperience(), review.getStrengths(), review.getGaps(), review.getCreatedAt()));
    }
}
