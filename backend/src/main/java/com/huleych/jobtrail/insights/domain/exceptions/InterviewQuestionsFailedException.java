package com.huleych.jobtrail.insights.domain.exceptions;

import java.util.UUID;

public class InterviewQuestionsFailedException extends RuntimeException {
    public InterviewQuestionsFailedException(UUID applicationId) {
        super("AI returned no interview questions for application: " + applicationId);
    }
}
