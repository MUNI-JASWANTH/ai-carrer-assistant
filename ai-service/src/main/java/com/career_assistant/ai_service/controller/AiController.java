package com.career_assistant.ai_service.controller;

import com.career_assistant.ai_service.dto.common.ApiResponse;
import com.career_assistant.ai_service.dto.request.CoverLetterRequest;
import com.career_assistant.ai_service.dto.request.InterviewRequest;
import com.career_assistant.ai_service.dto.request.JobMatchRequest;
import com.career_assistant.ai_service.dto.request.LearningRoadmapRequest;
import com.career_assistant.ai_service.dto.response.*;
import com.career_assistant.ai_service.service.AiService;
import com.career_assistant.ai_service.service.GeminiService;
import com.career_assistant.ai_service.util.ApiResponseUtil;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/ai")
@RequiredArgsConstructor
@Tag(name = "AI Services", description = "Endpoints for AI-driven career tools including resume analysis, cover letter generation, and job matching.")
public class AiController {

    private final AiService aiService;
    private final GeminiService geminiService;

    @Operation(
            summary = "Test AI Connection",
            description = "Pings the Gemini AI service to ensure the integration is active and properly configured."
    )
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Gemini service is reachable"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "500", description = "AI Service connection failure", content = @Content)
    })
    @GetMapping("/test")
    public ApiResponse<String> testGemini() {
        return ApiResponseUtil.success(
                "Gemini Successfully Connected",
                geminiService.testConnection());
    }

    @Operation(
            summary = "Get Resume Content",
            description = "Fetches the raw, parsed text/content of a saved resume by its unique ID."
    )
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Resume fetched successfully"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "404", description = "Resume not found", content = @Content)
    })
    @GetMapping("/resume/{id}")
    public ApiResponse<ResumeContentResponse> getResumeContent(
            @Parameter(description = "The unique ID of the resume to fetch", example = "101")
            @PathVariable Long id) {
        return ApiResponseUtil.success(
                "Resume fetched successfully",
                aiService.getResumeContent(id)
        );
    }

    @Operation(
            summary = "Analyze Resume",
            description = "Processes a resume through the AI engine to extract strengths, weaknesses, and improvement suggestions."
    )
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Resume analyzed successfully"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "404", description = "Resume not found", content = @Content),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "500", description = "AI processing error", content = @Content)
    })
    @PostMapping("/analyze/{id}")
    public ApiResponse<ResumeAnalysisResponse> analyze(
            @Parameter(description = "The unique ID of the resume to analyze", example = "101")
            @PathVariable Long id) {
        return ApiResponseUtil.success(
                "Resume analyzed successfully",
                aiService.analyzeResume(id)
        );
    }

    @Operation(
            summary = "Match Resume to Job",
            description = "Compares a resume against a specific job description to generate a match score and missing keywords."
    )
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Match generated successfully"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "400", description = "Invalid request payload", content = @Content)
    })
    @PostMapping("/match")
    public ApiResponse<JobMatchResponse> matchResume(
            @io.swagger.v3.oas.annotations.parameters.RequestBody(description = "Details of the resume and job description to match")
            @Valid @RequestBody JobMatchRequest request) {
        return ApiResponseUtil.success(
                "Resume matched successfully",
                aiService.matchResume(request)
        );
    }

    @Operation(
            summary = "Generate Cover Letter",
            description = "Generates a tailored cover letter using AI based on the user's resume and a target job description."
    )
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Cover letter generated successfully"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "400", description = "Invalid request payload", content = @Content)
    })
    @PostMapping("/cover-letter")
    public ApiResponse<CoverLetterResponse> coverLetter(
            @io.swagger.v3.oas.annotations.parameters.RequestBody(description = "Job description and resume references required for generation")
            @Valid @RequestBody CoverLetterRequest request) {
        return ApiResponseUtil.success(
                "Cover letter generated successfully",
                aiService.generateCoverLetter(request)
        );
    }

    @Operation(
            summary = "Generate Interview Questions",
            description = "Creates role-specific interview questions (technical and behavioral) based on the provided job description and candidate level."
    )
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Questions generated successfully"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "400", description = "Invalid request payload", content = @Content)
    })
    @PostMapping("/interview")
    public ApiResponse<InterviewResponse> interview(
            @io.swagger.v3.oas.annotations.parameters.RequestBody(description = "Parameters defining the interview context (role, experience level)")
            @Valid @RequestBody InterviewRequest request) {
        return ApiResponseUtil.success(
                "Interview questions generated successfully",
                aiService.generateInterviewQuestions(request));
    }

    @Operation(
            summary = "Generate Learning Roadmap",
            description = "Designs a step-by-step learning roadmap to help a candidate upskill for a specific career goal or job description."
    )
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Roadmap generated successfully"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "400", description = "Invalid request payload", content = @Content)
    })
    @PostMapping("/roadmap")
    public ApiResponse<LearningRoadmapResponse> roadmap(
            @io.swagger.v3.oas.annotations.parameters.RequestBody(description = "Current skills and target career goal to base the roadmap on")
            @Valid @RequestBody LearningRoadmapRequest request) {
        return ApiResponseUtil.success(
                "Learning roadmap generated successfully",
                aiService.generateLearningRoadmap(request));
    }
}