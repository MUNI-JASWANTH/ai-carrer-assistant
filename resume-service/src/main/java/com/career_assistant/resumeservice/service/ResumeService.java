package com.career_assistant.resumeservice.service;

import com.career_assistant.resumeservice.dto.response.DownloadResponse;
import com.career_assistant.resumeservice.dto.response.ResumeContentResponse;
import com.career_assistant.resumeservice.dto.response.ResumeResponse;
import com.career_assistant.resumeservice.dto.response.ResumeUploadResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface ResumeService {
    ResumeUploadResponse upload(MultipartFile file, Jwt jwt);

    List<ResumeResponse> getMyResumes(String userId);

    Page<ResumeResponse> getMyResumes(String userId, Pageable pageable);

    ResumeResponse getResume(Long id, String userId);

    void deleteResume(Long id, String userId);

    DownloadResponse downloadResume(Long id, String userId);

    ResumeContentResponse getResumeContent(Long id, String userId);
}
