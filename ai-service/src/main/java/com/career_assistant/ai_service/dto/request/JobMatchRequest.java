package com.career_assistant.ai_service.dto.request;

import jakarta.validation.constraints.NotNull;

public record JobMatchRequest(

        @NotNull
        Long resumeId,

        @NotNull
        String jobDescription


) {
}
