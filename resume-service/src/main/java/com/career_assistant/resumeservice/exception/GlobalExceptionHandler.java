package com.career_assistant.resumeservice.exception;

import com.career_assistant.resumeservice.dto.common.ApiResponse;
import com.career_assistant.resumeservice.util.ApiResponseUtil;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    //Resume Handling
    @ExceptionHandler(ResumeException.class)
    public ResponseEntity<ApiResponse<Void>> handleResumeException(ResumeException ex){

        return ResponseEntity
                .badRequest()
                .body(ApiResponseUtil.failure(ex.getMessage()));

    }

    //Resource Missing
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiResponse<Void>> handleNotFound(ResourceNotFoundException ex) {
        return ResponseEntity
                .status(HttpStatus.NOT_FOUND)
                .body(ApiResponseUtil.failure(ex.getMessage()));

    }

    //Ownership Errors
    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<ApiResponse<Void>> handleAccessDenied(AccessDeniedException ex) {
        return ResponseEntity
                .status(HttpStatus.FORBIDDEN)
                .body(ApiResponseUtil.failure(ex.getMessage()));

    }

}
