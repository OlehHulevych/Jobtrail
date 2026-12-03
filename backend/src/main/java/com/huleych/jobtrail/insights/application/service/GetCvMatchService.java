package com.huleych.jobtrail.insights.application.service;

import com.huleych.jobtrail.identity.domain.entity.CvDocument;
import com.huleych.jobtrail.identity.domain.exceptions.CvDocumentNotFoundException;
import com.huleych.jobtrail.identity.domain.exceptions.NotCvDocumentOwnerException;
import com.huleych.jobtrail.identity.infrastructure.repository.CvDocumentRepository;
import com.huleych.jobtrail.insights.application.result.MatchAnalysisResult;
import com.huleych.jobtrail.insights.domain.entity.CvMatchAnalysis;
import com.huleych.jobtrail.insights.infrastructure.repository.CvMatchAnalysisRepository;
import com.huleych.jobtrail.tracking.domain.entity.JobApplication;
import com.huleych.jobtrail.tracking.domain.exceptions.ApplicationNotFoundException;
import com.huleych.jobtrail.tracking.domain.exceptions.NotApplicationOwnerException;
import com.huleych.jobtrail.tracking.infrastructure.repository.JobApplicationRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class GetCvMatchService {
    private final JobApplicationRepository jobApplicationRepository;
    private final CvDocumentRepository cvDocumentRepository;
    private final CvMatchAnalysisRepository cvMatchAnalysisRepository;

    public GetCvMatchService(JobApplicationRepository jobApplicationRepository, CvDocumentRepository cvDocumentRepository,
                             CvMatchAnalysisRepository cvMatchAnalysisRepository) {
        this.jobApplicationRepository = jobApplicationRepository;
        this.cvDocumentRepository = cvDocumentRepository;
        this.cvMatchAnalysisRepository = cvMatchAnalysisRepository;
    }

    public Optional<MatchAnalysisResult> execute(UUID userId, UUID applicationId, UUID cvId) {
        if (userId == null) throw new IllegalArgumentException("Id of User is required");
        if (applicationId == null) throw new IllegalArgumentException("job application id is required");
        if (cvId == null) throw new IllegalArgumentException("Cv id is required");

        JobApplication jobApplication = jobApplicationRepository.findById(applicationId).orElse(null);
        if (jobApplication == null) throw new ApplicationNotFoundException(applicationId);
        if (!jobApplication.getOwnerId().equals(userId)) throw new NotApplicationOwnerException(userId, applicationId);
        CvDocument cvDocument = cvDocumentRepository.findById(cvId).orElse(null);
        if (cvDocument == null) throw new CvDocumentNotFoundException(cvId);
        if (!cvDocument.getUser().getId().equals(userId)) throw new NotCvDocumentOwnerException(userId, cvId);

        return cvMatchAnalysisRepository.findLatest(applicationId, cvId).map(this::toResult);
    }

    private MatchAnalysisResult toResult(CvMatchAnalysis analysis) {
        List<String> suggestions = analysis.getSuggestions() == null || analysis.getSuggestions().isBlank()
                ? List.of() : List.of(analysis.getSuggestions().split("\n"));
        return new MatchAnalysisResult(analysis.getMatchScore(), analysis.getMatchedSkills(),
                analysis.getMissingSkills(), suggestions);
    }
}
