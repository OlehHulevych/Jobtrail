package com.huleych.jobtrail.insights.web.controller;

import com.huleych.jobtrail.identity.domain.entity.User;
import com.huleych.jobtrail.insights.application.result.InterviewQuestionsResult;
import com.huleych.jobtrail.insights.application.service.InterviewQuestionsChatService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/applications")
public class InterviewQuestionsController {
    private final InterviewQuestionsChatService interviewQuestionsChatService;

    public InterviewQuestionsController(InterviewQuestionsChatService interviewQuestionsChatService) {
        this.interviewQuestionsChatService = interviewQuestionsChatService;
    }

    @PostMapping("/{id}/interview-questions")
    public InterviewQuestionsResult generate(@AuthenticationPrincipal User user, @PathVariable UUID id) {
        return interviewQuestionsChatService.execute(user.getId(), id);
    }
}
