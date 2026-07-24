package com.career_assistant.resumeservice.dto.response;

import java.time.LocalDateTime;

public record ResumeUploadResponse(

        Long resumeId,

        String fileName,

        String status,

        LocalDateTime uploadedAt

) {
}