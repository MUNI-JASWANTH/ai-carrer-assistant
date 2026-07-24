package com.career_assistant.ai_service.util;

public final class GeminiResponseCleaner {

    private GeminiResponseCleaner() {
    }

    public static String clean(String response) {

        if (response == null) {
            return "";
        }

        response = response.trim();

        // Remove opening markdown fence
        response = response.replaceFirst("^```[a-zA-Z]*\\s*", "");

        // Remove closing markdown fence
        response = response.replaceFirst("\\s*```$", "");

        return response.trim();
    }
}