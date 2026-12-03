package com.huleych.jobtrail.identity.infrastructure.repository;

import com.huleych.jobtrail.identity.domain.entity.CvDocument;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface SpringDataCvDocumentRepository extends JpaRepository<CvDocument, UUID> {
    Optional<CvDocument> findFirstByUserIdOrderByCreatedAtDesc(UUID userId);
    List<CvDocument> findAllByUserId(UUID userId);
}
