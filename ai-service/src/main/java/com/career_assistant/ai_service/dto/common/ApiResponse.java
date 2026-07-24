package com.career_assistant.ai_service.dto.common;

import java.time.LocalDateTime;

public record ApiResponse<T>(
        boolean success,
        String message,
        LocalDateTime timestamp,
        T data
) {

}
