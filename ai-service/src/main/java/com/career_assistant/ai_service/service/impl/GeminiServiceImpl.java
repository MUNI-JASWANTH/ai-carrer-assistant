package com.career_assistant.ai_service.service.impl;

import com.career_assistant.ai_service.dto.request.CoverLetterRequest;
import com.career_assistant.ai_service.dto.request.InterviewRequest;
import com.career_assistant.ai_service.dto.request.LearningRoadmapRequest;
import com.career_assistant.ai_service.dto.response.*;
import com.career_assistant.ai_service.service.AiExecutor;
import com.career_assistant.ai_service.service.GeminiService;
import com.career_assistant.ai_service.service.PromptService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class GeminiServiceImpl implements GeminiService {

    private final PromptService promptService;
    private final AiExecutor aiExecutor;

    @Override
    public String testConnection() {

        log.info("Testing Gemini connection...");

        return aiExecutor.executeText("Say Hello from Gemini.");
    }

    @Override
    public ResumeAnalysisResponse analyze(String resumeText) {

        log.info("Generating resume analysis...");

        String prompt =
                promptService.resumeAnalysisPrompt(resumeText);

        return aiExecutor.execute(
                prompt,
                ResumeAnalysisResponse.class
        );
    }

    @Override
    public JobMatchResponse matchResume(
            String resume,
            String jobDescription) {

        log.info("Matching resume with job description...");

        String prompt =
                promptService.jobMatchPrompt(
                        resume,
                        jobDescription
                );

        return aiExecutor.execute(
                prompt,
                JobMatchResponse.class
        );
    }

    @Override
    public CoverLetterResponse generateCoverLetter(
            String resume,
            CoverLetterRequest request) {

        log.info(
                "Generating cover letter for company={} position={}",
                request.company(),
                request.position()
        );

        String prompt =
                promptService.coverLetterPrompt(
                        resume,
                        request.company(),
                        request.position(),
                        request.jobDescription()
                );

        String coverLetter =
                aiExecutor.executeText(prompt);

        return new CoverLetterResponse(coverLetter);
    }

    @Override
    public InterviewResponse generateInterviewQuestions(
            String resume,
            InterviewRequest request) {

        log.info(
                "Generating {} interview questions for role={}",
                request.numberOfQuestions(),
                request.jobRole()
        );

        String prompt =
                promptService.interviewPrompt(
                        resume,
                        request.jobRole(),
                        request.numberOfQuestions()
                );

        return aiExecutor.execute(
                prompt,
                InterviewResponse.class
        );
    }

    @Override
    public LearningRoadmapResponse generateLearningRoadmap(
            String resume,
            LearningRoadmapRequest request) {

        log.info(
                "Generating learning roadmap for role={}",
                request.targetRole()
        );

        String prompt =
                promptService.learningRoadmapPrompt(
                        resume,
                        request.targetRole()
                );

        return aiExecutor.execute(
                prompt,
                LearningRoadmapResponse.class
        );
    }
}