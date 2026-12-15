package com.huleych.jobtrail.insights.application.result;

import java.util.List;

public record InterviewQuestionsResult(List<Question> questions) {
    public enum Category {TECHNICAL, EXPERIENCE, GENERAL}

    public record Question(Category category, String question) {
    }
}
