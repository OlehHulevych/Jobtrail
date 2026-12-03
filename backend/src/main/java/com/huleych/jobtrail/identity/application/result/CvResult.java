package com.huleych.jobtrail.identity.application.result;

import com.huleych.jobtrail.identity.domain.enums.ExtractionStatus;

import java.time.LocalDateTime;
import java.util.UUID;

public record CvResult(UUID id, String originalName, String contentType, ExtractionStatus extractionStatus, LocalDateTime createdAt) {
}
