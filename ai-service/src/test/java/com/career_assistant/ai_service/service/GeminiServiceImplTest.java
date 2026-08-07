package com.career_assistant.ai_service.service;

import com.career_assistant.ai_service.dto.request.CoverLetterRequest;
import com.career_assistant.ai_service.dto.request.InterviewRequest;
import com.career_assistant.ai_service.dto.request.LearningRoadmapRequest;
import com.career_assistant.ai_service.dto.response.*;
import com.career_assistant.ai_service.service.impl.GeminiServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class GeminiServiceImplTest {

    @Mock
    private PromptService promptService;

    @Mock
    private AiExecutor aiExecutor;

    @InjectMocks
    private GeminiServiceImpl geminiService;

    @Test
    void testConnection_ShouldReturnGreeting() {

        String response = "Hello from Gemini";

        when(aiExecutor.executeText("Say Hello from Gemini."))
                .thenReturn(response);

        String result = geminiService.testConnection();

        assertEquals(response, result);

        verify(aiExecutor).executeText("Say Hello from Gemini.");
    }

    @Test
    void analyze_ShouldReturnResumeAnalysis() {

        String resume = "Java Spring Boot";

        String prompt = "analysis prompt";

        ResumeAnalysisResponse expected =
                mock(ResumeAnalysisResponse.class);

        when(promptService.resumeAnalysisPrompt(resume))
                .thenReturn(prompt);

        when(aiExecutor.execute(
                prompt,
                ResumeAnalysisResponse.class))
                .thenReturn(expected);

        ResumeAnalysisResponse result =
                geminiService.analyze(resume);

        assertEquals(expected, result);

        verify(promptService).resumeAnalysisPrompt(resume);

        verify(aiExecutor).execute(
                prompt,
                ResumeAnalysisResponse.class);
    }

    @Test
    void matchResume_ShouldReturnJobMatchResponse() {

        String resume = "Resume";

        String jd = "Job Description";

        String prompt = "match prompt";

        JobMatchResponse expected =
                mock(JobMatchResponse.class);

        when(promptService.jobMatchPrompt(
                resume,
                jd))
                .thenReturn(prompt);

        when(aiExecutor.execute(
                prompt,
                JobMatchResponse.class))
                .thenReturn(expected);

        JobMatchResponse result =
                geminiService.matchResume(resume, jd);

        assertEquals(expected, result);

        verify(promptService)
                .jobMatchPrompt(resume, jd);

        verify(aiExecutor)
                .execute(prompt, JobMatchResponse.class);
    }

    @Test
    void generateCoverLetter_ShouldReturnCoverLetterResponse() {

        String resume = "Resume";

        CoverLetterRequest request =
                new CoverLetterRequest(
                        1L,
                        "Google",
                        "Java Developer",
                        "Needed a java, springboot, microserviced based backed end developer with 0-5 years of experience"
                );

        String prompt = "cover prompt";

        String letter = "Generated Cover Letter";

        when(promptService.coverLetterPrompt(
                resume,
                request.company(),
                request.position(),
                request.jobDescription()))
                .thenReturn(prompt);

        when(aiExecutor.executeText(prompt))
                .thenReturn(letter);

        CoverLetterResponse response =
                geminiService.generateCoverLetter(
                        resume,
                        request);

        assertEquals(
                letter,
                response.coverLetter());

        verify(promptService)
                .coverLetterPrompt(
                        resume,
                        request.company(),
                        request.position(),
                        request.jobDescription()
                );

        verify(aiExecutor)
                .executeText(prompt);
    }

    @Test
    void generateInterviewQuestions_ShouldReturnInterviewResponse() {

        String resume = "Resume";

        InterviewRequest request =
                new InterviewRequest(
                        3L,
                        "Java Developer",
                        10
                );

        String prompt = "interview prompt";

        InterviewResponse expected =
                mock(InterviewResponse.class);

        when(promptService.interviewPrompt(
                resume,
                request.jobRole(),
                request.numberOfQuestions()))
                .thenReturn(prompt);

        when(aiExecutor.execute(
                prompt,
                InterviewResponse.class))
                .thenReturn(expected);

        InterviewResponse result =
                geminiService.generateInterviewQuestions(
                        resume,
                        request);

        assertEquals(expected, result);

        verify(promptService)
                .interviewPrompt(
                        resume,
                        request.jobRole(),
                        request.numberOfQuestions());

        verify(aiExecutor)
                .execute(prompt,
                        InterviewResponse.class);
    }

    @Test
    void generateLearningRoadmap_ShouldReturnRoadmap() {

        String resume = "Resume";

        LearningRoadmapRequest request =
                new LearningRoadmapRequest(
                        3L,
                        "Senior Java Developer"
                );

        String prompt = "roadmap prompt";

        LearningRoadmapResponse expected =
                mock(LearningRoadmapResponse.class);

        when(promptService.learningRoadmapPrompt(
                resume,
                request.targetRole()))
                .thenReturn(prompt);

        when(aiExecutor.execute(
                prompt,
                LearningRoadmapResponse.class))
                .thenReturn(expected);

        LearningRoadmapResponse result =
                geminiService.generateLearningRoadmap(
                        resume,
                        request);

        assertEquals(expected, result);

        verify(promptService)
                .learningRoadmapPrompt(
                        resume,
                        request.targetRole());

        verify(aiExecutor)
                .execute(
                        prompt,
                        LearningRoadmapResponse.class);
    }

}