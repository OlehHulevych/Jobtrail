package com.huleych.jobtrail.insights.web.controller;

import com.huleych.jobtrail.identity.domain.entity.User;
import com.huleych.jobtrail.insights.application.service.CvReviewChatService;
import com.huleych.jobtrail.insights.application.service.GetCvReviewService;
import com.huleych.jobtrail.insights.web.response.CvReviewResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/cv")
public class CvReviewController {
    private final CvReviewChatService cvReviewChatService;

    private final GetCvReviewService getCvReviewService;

    public CvReviewController(CvReviewChatService cvReviewChatService, GetCvReviewService getCvReviewService) {
        this.cvReviewChatService = cvReviewChatService;
        this.getCvReviewService = getCvReviewService;
    }

    @GetMapping("/{id}/analysis")
    public ResponseEntity<CvReviewResponse> get(@AuthenticationPrincipal User user, @PathVariable UUID id) {
        return getCvReviewService.execute(user.getId(), id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.noContent().build());
    }

    @PostMapping("/{id}/analysis")
    public CvReviewResponse review(@AuthenticationPrincipal User user, @PathVariable UUID id) {
        return cvReviewChatService.execute(user.getId(), id);
    }
}
