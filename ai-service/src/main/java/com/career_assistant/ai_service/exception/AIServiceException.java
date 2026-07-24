package com.career_assistant.ai_service.exception;

public class AIServiceException extends RuntimeException {
    public AIServiceException(String message) {
        super(message);
    }
    public AIServiceException(String message, Throwable cause) {
        super(message, cause);
    }
}
