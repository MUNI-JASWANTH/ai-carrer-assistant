package com.career_assistant.resumeservice.controller;

import com.career_assistant.resumeservice.dto.common.ApiResponse;
import com.career_assistant.resumeservice.util.ApiResponseUtil;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/resumes")
public class HealthController {

    @GetMapping("/health")
    public ApiResponse<String> health(){
        return ApiResponseUtil.success(
                "Resume Service is Runing",
                "UP"
        );

    }

    @GetMapping("/me")
    public ApiResponse<Map<String,Object>> me(

            @AuthenticationPrincipal Jwt jwt

    ){

        return ApiResponseUtil.success(

                "User information",

                jwt.getClaims()

        );

    }

}
