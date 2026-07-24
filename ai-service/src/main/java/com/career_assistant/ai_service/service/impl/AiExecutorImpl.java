package com.career_assistant.ai_service.service.impl;

import com.career_assistant.ai_service.exception.AIServiceException;
import com.career_assistant.ai_service.service.AiExecutor;
import com.career_assistant.ai_service.util.GeminiResponseCleaner;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class AiExecutorImpl implements AiExecutor {

    private final ChatClient chatClient;
    private final ObjectMapper objectMapper;

    @Override
    public <T> T execute(
            String prompt,
            Class<T> responseType) {

        try {

            log.debug("Sending structured prompt to Gemini");

            String response = chatClient
                    .prompt(prompt)
                    .call()
                    .content();

            response = GeminiResponseCleaner.clean(response);

            log.debug("Gemini structured response received");

            return objectMapper.readValue(
                    response,
                    responseType
            );

        } catch (Exception ex) {

            log.error("Failed to execute structured AI request", ex);

            throw new AIServiceException(
                    "Failed to process AI response.",
                    ex
            );
        }
    }

    @Override
    public String executeText(String prompt) {

        try {

            log.debug("Sending text prompt to Gemini");

            String response = chatClient
                    .prompt(prompt)
                    .call()
                    .content();

            response = GeminiResponseCleaner.clean(response);

            log.debug("Gemini text response received");

            return response;

        } catch (Exception ex) {

            log.error("Failed to execute text AI request", ex);

            throw new AIServiceException(
                    "Failed to generate AI response.",
                    ex
            );
        }
    }
}