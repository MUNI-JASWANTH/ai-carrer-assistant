package com.career_assistant.ai_service.dto.response;

public record RoadmapStep(

        Integer step,

        String topic,

        String reason,

        String duration

) {
}