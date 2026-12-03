package com.huleych.jobtrail.identity.application.service;

import com.huleych.jobtrail.identity.domain.entity.CvDocument;
import com.huleych.jobtrail.identity.infrastructure.repository.CvDocumentRepository;
import com.huleych.jobtrail.identity.infrastructure.storage.FileStorage;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class DeleteCvService {
    private final CvDocumentRepository cvDocumentRepository;
    private final FileStorage storage;

    public DeleteCvService(CvDocumentRepository cvDocumentRepository, FileStorage storage){
        this.cvDocumentRepository = cvDocumentRepository;
        this.storage = storage;
    }

    // Removes every upload of the user, so a replaced CV does not come back.
    public void execute(UUID userId){
        if(userId==null) throw new IllegalArgumentException("Id of User is required");
        for (CvDocument cvDocument : cvDocumentRepository.findAllByUserId(userId)) {
            // File first: if the database delete fails, a retry can still finish the job.
            storage.delete(cvDocument.getObjectKey());
            cvDocumentRepository.delete(cvDocument);
        }
    }
}
