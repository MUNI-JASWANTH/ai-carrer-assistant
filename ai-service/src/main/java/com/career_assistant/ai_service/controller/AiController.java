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
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/ai")
@RequiredArgsConstructor
public class AiController {
    private final AiService aiService;
    private final GeminiService  geminiService;

    @GetMapping("/test")
    public ApiResponse<String> testGemini(){
        return ApiResponseUtil.success(
                "Gemini Successfully Connected",
                geminiService.testConnection());

    }

    @GetMapping("/resume/{id}")
    public ApiResponse<ResumeContentResponse> getResumeContent(@PathVariable Long id){
        return ApiResponseUtil.success(
                "Resume fetched successfully",
                aiService.getResumeContent(id)
        );

    }

    @PostMapping("/analyze/{id}")
    public ApiResponse<ResumeAnalysisResponse> analyze(
            @PathVariable Long id
    ) {

        return ApiResponseUtil.success("Resume analyzed successfully",
                aiService.analyzeResume(id)
        );
    }

    @PostMapping("/match")
    public ApiResponse<JobMatchResponse> matchResume(

            @RequestBody
            @Valid
            JobMatchRequest request) {

        return ApiResponseUtil.success(
                "Resume matched successfully",
                aiService.matchResume(request)
        );
    }

    @PostMapping("/cover-letter")
    public ApiResponse<CoverLetterResponse> coverLetter(

            @Valid
            @RequestBody
            CoverLetterRequest request){

        return ApiResponseUtil.success(
                "Cover letter generated successfully",
                aiService.generateCoverLetter(request)
        );

    }

    @PostMapping("/interview")
    public ApiResponse<InterviewResponse> interview(

            @Valid
            @RequestBody
            InterviewRequest request){

        return ApiResponseUtil.success("Interview questions generated successfully",
                aiService.generateInterviewQuestions(request));

    }

    @PostMapping("/roadmap")
    public ApiResponse<LearningRoadmapResponse> roadmap(

            @Valid
            @RequestBody
            LearningRoadmapRequest request){

        return ApiResponseUtil.success("Learning roadmap generated successfully",
                aiService.generateLearningRoadmap(request));
    }
}
