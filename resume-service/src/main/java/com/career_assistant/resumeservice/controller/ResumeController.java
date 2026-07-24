package com.career_assistant.resumeservice.controller;

import com.career_assistant.resumeservice.dto.common.ApiResponse;
import com.career_assistant.resumeservice.dto.response.DownloadResponse;
import com.career_assistant.resumeservice.dto.response.ResumeContentResponse;
import com.career_assistant.resumeservice.dto.response.ResumeResponse;
import com.career_assistant.resumeservice.dto.response.ResumeUploadResponse;
import com.career_assistant.resumeservice.service.ResumeService;
import com.career_assistant.resumeservice.util.ApiResponseUtil;

import org.springframework.core.io.Resource;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.awt.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/resumes")
public class ResumeController {

    private ResumeService resumeService;

    public ResumeController(ResumeService resumeService) {
        this.resumeService = resumeService;
    }

    @PostMapping(value = "/uploads",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ApiResponse<ResumeUploadResponse> upload(@RequestParam("file") MultipartFile file, @AuthenticationPrincipal Jwt jwt) {
        return ApiResponseUtil.success(
                "Resume Uploaded Successfully",
                resumeService.upload(file, jwt)
        );

    }

    @GetMapping("/{id}")
    public ApiResponse<ResumeResponse> get(@PathVariable Long id,
            @AuthenticationPrincipal Jwt jwt
    ) {

        return ApiResponseUtil.success("Resume fetched", resumeService
                .getResume(id, jwt.getSubject())
        );

    }

    @GetMapping("/{id}/content")
    public ApiResponse<ResumeContentResponse> content(@PathVariable Long id, @AuthenticationPrincipal Jwt jwt){
        return ApiResponseUtil.success("Resume content fetched",
                resumeService.getResumeContent(id, jwt.getSubject()));

    }

    @GetMapping("/my/all")
    public ApiResponse<List<ResumeResponse>> my(@AuthenticationPrincipal Jwt jwt) {
        return ApiResponseUtil.success(
                "Resume Fetched Successfully",
                resumeService.getMyResumes(jwt.getSubject())
        );
    }

    @GetMapping("/my")
    public ApiResponse<Page<ResumeResponse>> my(@AuthenticationPrincipal Jwt jwt, Pageable pageable) {
        return ApiResponseUtil.success(
                "Resume Fetched Successfully",
                resumeService.getMyResumes(jwt.getSubject(), pageable)
        );
    }


    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id, @AuthenticationPrincipal Jwt jwt) {

        resumeService.deleteResume(id, jwt.getSubject());

        return ApiResponseUtil.success("Resume deleted");

    }

    @GetMapping("/{id}/download")
    public ResponseEntity<Resource> download(@PathVariable Long id, @AuthenticationPrincipal Jwt jwt){
        DownloadResponse response = resumeService.downloadResume(id, jwt.getSubject());
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\""
                                +
                                response.originalName()
                                +
                                "\""
                )
                .contentType(MediaType.APPLICATION_PDF)
                .body(response.resource());

    }
}
