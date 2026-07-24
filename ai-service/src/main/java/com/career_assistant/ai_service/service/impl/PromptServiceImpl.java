package com.career_assistant.ai_service.service.impl;

import com.career_assistant.ai_service.prompt.*;
import com.career_assistant.ai_service.service.PromptService;
import org.springframework.stereotype.Service;

@Service
public class PromptServiceImpl implements PromptService {
    @Override
    public String resumeAnalysisPrompt(String resume) {
        return ResumeAnalysisPrompt.build(resume);
    }
    public String jobMatchPrompt(String resumeId, String jobDescription) {
        return JobMatchPrompt.build(resumeId, jobDescription);
    }

    @Override
    public String coverLetterPrompt(String resume, String company, String position, String jobDescription) {
        return CoverLetterPrompt.build(
                resume,
                company,
                position,
                jobDescription
        );
    }

    @Override
    public String interviewPrompt(String resume, String role, Integer count){
        return InterviewPrompt.build(resume, role, count);
    }

    @Override
    public String learningRoadmapPrompt(String resume, String role){
        return LearningRoadmapPrompt.build(resume, role);
    }


}
