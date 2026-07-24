package com.career_assistant.resumeservice.dto.response;

import java.time.LocalDateTime;

public record ResumeResponse(

        Long id,

        String fileName,

        Long fileSize,

        LocalDateTime uploadedAt,

        Boolean parsed

) {
}