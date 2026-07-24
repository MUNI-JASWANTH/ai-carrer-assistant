package com.career_assistant.ai_service.service;

import com.career_assistant.ai_service.dto.request.CoverLetterRequest;
import com.career_assistant.ai_service.dto.request.InterviewRequest;
import com.career_assistant.ai_service.dto.request.JobMatchRequest;
import com.career_assistant.ai_service.dto.request.LearningRoadmapRequest;
import com.career_assistant.ai_service.dto.response.*;

public interface AiService {
    ResumeContentResponse  getResumeContent(Long id);

    ResumeAnalysisResponse analyzeResume(Long id);

    JobMatchResponse matchResume(JobMatchRequest request);

    CoverLetterResponse generateCoverLetter(CoverLetterRequest request);

    InterviewResponse generateInterviewQuestions(InterviewRequest request);

    LearningRoadmapResponse generateLearningRoadmap(LearningRoadmapRequest request);
}
