package com.career_assistant.ai_service.service.impl;

import com.career_assistant.ai_service.service.ChatClientService;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ChatClientServiceImpl implements ChatClientService {
    private final ChatClient chatClient;

    @Override
    public String call(String prompt) {
        return chatClient
                .prompt(prompt)
                .call()
                .content();
    }
}
