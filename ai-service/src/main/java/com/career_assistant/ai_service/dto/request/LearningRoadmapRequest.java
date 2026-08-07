package com.career_assistant.ai_service.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record LearningRoadmapRequest(

        @NotNull
        Long resumeId,

        @NotBlank
        String targetRole



) {
}