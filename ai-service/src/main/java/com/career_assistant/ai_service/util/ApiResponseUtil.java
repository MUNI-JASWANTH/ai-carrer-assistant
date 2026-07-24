package com.career_assistant.ai_service.util;

import com.career_assistant.ai_service.dto.common.ApiResponse;

import java.time.LocalDateTime;

public final class ApiResponseUtil {

    private ApiResponseUtil() {
    }

    public static <T> ApiResponse<T> success(
            String message,
            T data
    ) {

        return new ApiResponse<>(
                true,
                message,
                LocalDateTime.now(),
                data
        );
    }

    public static ApiResponse<Void> success(
            String message
    ) {

        return new ApiResponse<>(
                true,
                message,
                LocalDateTime.now(),
                null
        );
    }

    public static ApiResponse<Void> failure(
            String message
    ) {

        return new ApiResponse<>(
                false,
                message,
                LocalDateTime.now(),
                null
        );
    }
}