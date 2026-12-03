package com.huleych.jobtrail.identity.infrastructure.repository;

import com.huleych.jobtrail.identity.domain.entity.CvDocument;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface CvDocumentRepository {

    CvDocument save(CvDocument cvDocument);
    Optional<CvDocument> findById(UUID id);
    Optional<CvDocument> findLatestByUserId(UUID userId);
    List<CvDocument> findAllByUserId(UUID userId);
    void delete(CvDocument cvDocument);

}
