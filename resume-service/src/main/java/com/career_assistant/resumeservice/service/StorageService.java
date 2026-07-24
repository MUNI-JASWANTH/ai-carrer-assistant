package com.career_assistant.resumeservice.service;

import org.springframework.core.io.Resource;
import org.springframework.web.multipart.MultipartFile;

public interface StorageService {
    String store(MultipartFile file);
    void delete(String fileName);
    Resource  load(String fileName);
    Resource downloadResume(Long id, String userId);
}
