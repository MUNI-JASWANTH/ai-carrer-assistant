package com.career_assistant.resumeservice.dto.response;

import org.springframework.core.io.Resource;

public record DownloadResponse(Resource resource, String originalName) {}