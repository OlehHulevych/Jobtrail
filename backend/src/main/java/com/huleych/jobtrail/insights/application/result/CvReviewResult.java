package com.huleych.jobtrail.insights.application.result;

import com.huleych.jobtrail.insights.domain.valueObjects.ExperienceHighlight;

import java.util.List;

public record CvReviewResult(
        String summary,
        List<String> skills,
        List<ExperienceHighlight> experience,
        List<String> strengths,
        List<String> gaps) {
}
