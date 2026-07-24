package com.career_assistant.ai_service.dto.response;

import java.util.List;

public record LearningRoadmapResponse(

        String currentLevel,

        String targetRole,

        List<RoadmapStep> roadmap,

        String estimatedCompletion

) {
}