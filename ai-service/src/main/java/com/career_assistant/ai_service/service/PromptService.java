package com.career_assistant.ai_service.service;

public interface PromptService {
    String resumeAnalysisPrompt(String resume);
    String jobMatchPrompt(String resumeId, String jobDescription);
    String coverLetterPrompt(
            String resume,
            String company,
            String position,
            String jobDescription
    );
    String interviewPrompt(String resume, String role, Integer count);
    String learningRoadmapPrompt(String resume, String role);
}
