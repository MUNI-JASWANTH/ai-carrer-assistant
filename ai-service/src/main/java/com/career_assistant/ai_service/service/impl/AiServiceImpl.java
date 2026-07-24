package com.career_assistant.ai_service.service.impl;

import com.career_assistant.ai_service.client.ResumeClient;
import com.career_assistant.ai_service.dto.common.ApiResponse;
import com.career_assistant.ai_service.dto.request.CoverLetterRequest;
import com.career_assistant.ai_service.dto.request.InterviewRequest;
import com.career_assistant.ai_service.dto.request.JobMatchRequest;
import com.career_assistant.ai_service.dto.request.LearningRoadmapRequest;
import com.career_assistant.ai_service.dto.response.*;
import com.career_assistant.ai_service.exception.AIServiceException;
import com.career_assistant.ai_service.service.AiService;
import com.career_assistant.ai_service.service.GeminiService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class AiServiceImpl implements AiService {
    private final ResumeClient resumeClient;
    private final GeminiService geminiService;


    @Override
    public ResumeContentResponse getResumeContent(Long resumeId) {
        log.info("Fetching resume content for id={}", resumeId);

        ApiResponse<ResumeContentResponse> response = resumeClient
                .getResumeContent(resumeId);

        if (!response.success()) {
            throw new AIServiceException("Failed to fetch resume from Resume Service");
        }

        return response.data();

    }

    @Override
    public ResumeAnalysisResponse analyzeResume(Long resumeId) {

        log.info("Starting AI analysis for resume={}", resumeId);

        ResumeContentResponse resume =
                getResumeContent(resumeId);

        ResumeAnalysisResponse response = geminiService.analyze(resume.text());

        log.info("AI analysis completed for resume={}", resumeId);

        return response;
    }

    @Override
    public JobMatchResponse matchResume(JobMatchRequest request) {

        ApiResponse<ResumeContentResponse> response =
                resumeClient.getResumeContent(request.resumeId());

        if (!response.success()) {
            throw new AIServiceException("Unable to fetch resume.");
        }

        ResumeContentResponse resume = response.data();

        return geminiService.matchResume(
                resume.text(),
                request.jobDescription()
        );
    }

    @Override
    public CoverLetterResponse generateCoverLetter(CoverLetterRequest request){

        ResumeContentResponse resume = getResumeContent(request.resumeId());

        return geminiService.generateCoverLetter(resume.text(), request);

    }

    @Override
    public InterviewResponse generateInterviewQuestions(InterviewRequest request){
        ResumeContentResponse resume = getResumeContent(request.resumeId());
        return geminiService.generateInterviewQuestions(resume.text(), request);

    }

    @Override
    public LearningRoadmapResponse generateLearningRoadmap(LearningRoadmapRequest request){
        ResumeContentResponse resume = getResumeContent(request.resumeId());
        return geminiService.generateLearningRoadmap(resume.text(), request);
    }
}
