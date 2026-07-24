package com.career_assistant.resumeservice.exception;

public class InvalidFileException
        extends ResumeException {

    public InvalidFileException(
            String message
    ) {
        super(message);
    }

}