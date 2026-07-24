package com.career_assistant.ai_service.service;

import com.career_assistant.ai_service.dto.request.CoverLetterRequest;
import com.career_assistant.ai_service.dto.request.InterviewRequest;
import com.career_assistant.ai_service.dto.request.LearningRoadmapRequest;
import com.career_assistant.ai_service.dto.response.*;

public interface GeminiService {

    String testConnection();

    ResumeAnalysisResponse analyze(String resumeText);

    JobMatchResponse matchResume(String resume, String jobDescription);

    CoverLetterResponse generateCoverLetter(String resume, CoverLetterRequest request);

    InterviewResponse generateInterviewQuestions(String resume, InterviewRequest request);

    LearningRoadmapResponse generateLearningRoadmap(String resume, LearningRoadmapRequest request);

}