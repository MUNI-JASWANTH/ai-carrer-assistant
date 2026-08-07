package com.career_assistant.ai_service.client;

import com.career_assistant.ai_service.config.FeignConfig;
import com.career_assistant.ai_service.dto.common.ApiResponse;
import com.career_assistant.ai_service.dto.response.ResumeContentResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(
        name = "RESUME-SERVICE",
        url = "${resume.service.url}",
        path = "/api/v1/resumes",
        configuration = FeignConfig.class
)
public interface ResumeClient {

    @GetMapping("/{id}/content")
    ApiResponse<ResumeContentResponse> getResumeContent(
            @PathVariable("id") Long id
    );

}