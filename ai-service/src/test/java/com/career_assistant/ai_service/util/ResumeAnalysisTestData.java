package com.career_assistant.ai_service.util;

import com.career_assistant.ai_service.dto.response.ResumeAnalysisResponse;

import java.util.List;

public class ResumeAnalysisTestData {

    public static ResumeAnalysisResponse createDummyResponse() {
        return new ResumeAnalysisResponse(
                85, // atsScore
                List.of("Java", "Spring Boot", "SQL", "Git", "REST APIs"), // skills
                List.of("Docker", "Kubernetes", "AWS"), // missingSkills
                List.of("Strong backend development experience", "Good understanding of MVC architecture"), // strengths
                List.of("Lack of cloud deployment experience", "Limited exposure to CI/CD pipelines"), // weaknesses
                List.of("Senior Backend Engineer", "Cloud Native Developer"), // careerSuggestions
                List.of("1. Learn Docker fundamentals", "2. Build a microservice with Kubernetes", "3. Study AWS basics"), // learningRoadmap
                List.of("How does Spring Boot auto-configuration work?", "How do you secure a REST API using JWT?", "Explain dependency injection."), // interviewQuestions
                "A strong backend-focused resume with solid Java fundamentals. Adding cloud and containerization skills will significantly improve marketability for modern microservice roles." // summary
        );
    }
}