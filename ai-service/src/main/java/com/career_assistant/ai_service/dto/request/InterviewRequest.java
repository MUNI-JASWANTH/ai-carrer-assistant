package com.career_assistant.ai_service.dto.request;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record InterviewRequest(

        @NotNull
        Long resumeId,

        @NotBlank
        String jobRole,

        @Min(5)
        @Max(30)
        Integer numberOfQuestions

) {}