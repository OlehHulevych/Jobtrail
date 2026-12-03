package com.huleych.jobtrail.insights.web.controller;

import com.huleych.jobtrail.identity.domain.entity.User;
import com.huleych.jobtrail.insights.application.result.MatchAnalysisResult;
import com.huleych.jobtrail.insights.application.service.GetCvMatchService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/cv/analysis")
public class CvMatchController {
    private final GetCvMatchService getCvMatchService;

    public CvMatchController(GetCvMatchService getCvMatchService) {
        this.getCvMatchService = getCvMatchService;
    }

    @GetMapping
    public ResponseEntity<MatchAnalysisResult> get(@AuthenticationPrincipal User user,
                                                   @RequestParam UUID applicationId, @RequestParam UUID cvId) {
        return getCvMatchService.execute(user.getId(), applicationId, cvId)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.noContent().build());
    }
}
