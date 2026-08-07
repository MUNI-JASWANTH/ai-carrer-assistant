package com.career_assistant.ai_service.util;

public final class GeminiResponseCleaner {

    private GeminiResponseCleaner() {
    }

    public static String clean(String response) {

        if (response == null) {
            return "";
        }

        response = response.trim();

        // Remove opening mark down fence
        response = response.replaceFirst("^```[a-zA-Z]*\\s*", "");

        // Remove closing mark down fence
        response = response.replaceFirst("\\s*```$", "");

        return response.trim();
    }
}