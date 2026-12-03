package com.huleych.jobtrail.insights.application.service;

import com.huleych.jobtrail.identity.domain.entity.CvDocument;
import com.huleych.jobtrail.identity.domain.enums.ExtractionStatus;
import com.huleych.jobtrail.identity.domain.exceptions.CvDocumentNotFoundException;
import com.huleych.jobtrail.identity.domain.exceptions.NotCvDocumentOwnerException;
import com.huleych.jobtrail.identity.infrastructure.repository.CvDocumentRepository;
import com.huleych.jobtrail.insights.application.result.CvReviewResult;
import com.huleych.jobtrail.insights.domain.entity.CvReview;
import com.huleych.jobtrail.insights.domain.exceptions.CvAnalysisFailedException;
import com.huleych.jobtrail.insights.infrastructure.repository.CvReviewRepository;
import com.huleych.jobtrail.insights.web.response.CvReviewResponse;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.google.genai.GoogleGenAiChatOptions;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class CvReviewChatService {
    private final ChatClient client;
    private final CvDocumentRepository cvDocumentRepository;
    private final CvReviewRepository cvReviewRepository;
    private final Resource reviewPrompt;

    public CvReviewChatService(CvDocumentRepository cvDocumentRepository, @Value("classpath:/prompts/cv-review.st") Resource reviewPrompt,
                               ChatClient.Builder builder, CvReviewRepository cvReviewRepository) {
        this.client = builder.build();
        this.cvDocumentRepository = cvDocumentRepository;
        this.reviewPrompt = reviewPrompt;
        this.cvReviewRepository = cvReviewRepository;
    }

    public CvReviewResponse execute(UUID userId, UUID cvId) {
        if (userId == null) throw new IllegalArgumentException("User id is required");
        if (cvId == null) throw new IllegalArgumentException("Cv id is required");

        CvDocument cvDocument = cvDocumentRepository.findById(cvId).orElse(null);
        if (cvDocument == null) throw new CvDocumentNotFoundException(cvId);
        if (!cvDocument.getUser().getId().equals(userId)) throw new NotCvDocumentOwnerException(userId, cvId);
        if (cvDocument.getExtractionStatus() != ExtractionStatus.DONE) throw new IllegalStateException("Text is not extracted");

        CvReviewResult result = client.prompt().options(GoogleGenAiChatOptions.builder().model("gemini-3.5-flash-lite"))
                .user(u -> u.text(reviewPrompt).param("cvText", cvDocument.getExtractedText())).call().entity(CvReviewResult.class);
        if (result == null) throw new CvAnalysisFailedException(cvId);

        CvReview cvReview = cvReviewRepository.findByCvId(cvId).orElse(null);
        if (cvReview == null) {
            cvReview = new CvReview(cvId, result.summary(), result.skills(), result.experience(), result.strengths(), result.gaps());
        } else {
            cvReview.replaceWith(result.summary(), result.skills(), result.experience(), result.strengths(), result.gaps());
        }
        CvReview saved = cvReviewRepository.save(cvReview);
        return new CvReviewResponse(saved.getId(), saved.getCvId(), saved.getSummary(), saved.getSkills(),
                saved.getExperience(), saved.getStrengths(), saved.getGaps(), saved.getCreatedAt());
    }
}
