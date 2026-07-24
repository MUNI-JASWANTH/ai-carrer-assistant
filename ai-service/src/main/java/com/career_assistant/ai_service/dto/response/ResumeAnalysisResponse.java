package com.career_assistant.ai_service.dto.response;

import java.util.List;

public record ResumeAnalysisResponse(

        Integer atsScore,

        List<String> skills,

        List<String> missingSkills,

        List<String> strengths,

        List<String> weaknesses,

        List<String> careerSuggestions,

        List<String> learningRoadmap,

        List<String> interviewQuestions,

        String summary

){}
