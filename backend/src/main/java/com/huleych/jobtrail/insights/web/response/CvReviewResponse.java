package com.huleych.jobtrail.insights.web.response;

import com.huleych.jobtrail.insights.domain.valueObjects.ExperienceHighlight;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public record CvReviewResponse(
        UUID id,
        UUID cvId,
        String summary,
        List<String> skills,
        List<ExperienceHighlight> experience,
        List<String> strengths,
        List<String> gaps,
        LocalDateTime createdAt) {
}
