package com.huleych.jobtrail.insights.application.service;

import com.huleych.jobtrail.insights.application.result.InterviewQuestionsResult;
import com.huleych.jobtrail.insights.domain.exceptions.InterviewQuestionsFailedException;
import com.huleych.jobtrail.tracking.domain.entity.JobApplication;
import com.huleych.jobtrail.tracking.domain.exceptions.ApplicationNotFoundException;
import com.huleych.jobtrail.tracking.domain.exceptions.NotApplicationOwnerException;
import com.huleych.jobtrail.tracking.infrastructure.repository.JobApplicationRepository;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.google.genai.GoogleGenAiChatOptions;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class InterviewQuestionsChatService {
    private final ChatClient builder;
    private final JobApplicationRepository jobApplicationRepository;
    private final Resource questionsPrompt;

    public InterviewQuestionsChatService(JobApplicationRepository jobApplicationRepository, @Value("classpath:/prompts/interview-questions.st") Resource questionsPrompt, ChatClient.Builder builder) {
        this.builder = builder.build();
        this.jobApplicationRepository = jobApplicationRepository;
        this.questionsPrompt = questionsPrompt;
    }

    public InterviewQuestionsResult execute(UUID userId, UUID applicationId) {
        if (userId == null) throw new IllegalArgumentException("User id is required");
        if (applicationId == null) throw new IllegalArgumentException("Application id is required");

        JobApplication application = jobApplicationRepository.findById(applicationId).orElse(null);
        if (application == null) throw new ApplicationNotFoundException(applicationId);
        if (!application.getOwnerId().equals(userId)) throw new NotApplicationOwnerException(userId, applicationId);

        InterviewQuestionsResult result = builder.prompt()
                .options(GoogleGenAiChatOptions.builder().model("gemini-3.5-flash-lite"))
                .user(u -> u.text(questionsPrompt)
                        .param("company", application.getCompany())
                        .param("position", application.getPosition())
                        .param("jobDescription", application.getJobDescription()))
                .call()
                .entity(InterviewQuestionsResult.class);
        if (result == null || result.questions() == null || result.questions().isEmpty())
            throw new InterviewQuestionsFailedException(applicationId);

        return result;
    }
}
