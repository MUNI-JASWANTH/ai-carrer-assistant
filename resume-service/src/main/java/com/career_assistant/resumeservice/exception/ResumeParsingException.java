package com.career_assistant.resumeservice.exception;

public class ResumeParsingException extends RuntimeException {
    public ResumeParsingException(String message, Throwable cause) {
        super(message);
    }
    public ResumeParsingException(String message) {}
}
