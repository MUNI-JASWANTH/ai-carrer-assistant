package com.career_assistant.resumeservice.service;

import org.springframework.web.multipart.MultipartFile;

public interface PdfParserService {

    String extract(MultipartFile file);

}
