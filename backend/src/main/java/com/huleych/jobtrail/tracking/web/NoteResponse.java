package com.huleych.jobtrail.tracking.web;

import java.time.LocalDateTime;
import java.util.UUID;

public record NoteResponse(UUID id, String value, LocalDateTime createdAt) {
}
