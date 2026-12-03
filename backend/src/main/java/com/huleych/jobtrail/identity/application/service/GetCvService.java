package com.huleych.jobtrail.identity.application.service;

import com.huleych.jobtrail.identity.application.result.CvResult;
import com.huleych.jobtrail.identity.infrastructure.repository.CvDocumentRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.UUID;

@Service
public class GetCvService {
    private final CvDocumentRepository cvDocumentRepository;

    public GetCvService(CvDocumentRepository cvDocumentRepository){
        this.cvDocumentRepository = cvDocumentRepository;
    }

    public Optional<CvResult> execute(UUID userId){
        if(userId==null) throw new IllegalArgumentException("Id of User is required");
        return cvDocumentRepository.findLatestByUserId(userId)
                .map(cv -> new CvResult(cv.getId(),cv.getOriginalName(),cv.getContentType(),cv.getExtractionStatus(),cv.getCreatedAt()));
    }
}
