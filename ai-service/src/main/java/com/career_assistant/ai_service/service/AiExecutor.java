package com.career_assistant.ai_service.service;

public interface AiExecutor {

    <T> T execute(
            String prompt,
            Class<T> responseType
    );

    String executeText(
            String prompt
    );

}