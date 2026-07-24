package com.career_assistant.ai_service.dto.response;

import java.util.List;

public record JobMatchResponse(

        Integer matchScore,

        Integer keywordCoverage,

        List<String> matchingSkills,

        List<String> missingSkills,

        List<String> strengths,

        List<String> improvements,

        List<String> interviewFocus,

        String summary
) {
}
