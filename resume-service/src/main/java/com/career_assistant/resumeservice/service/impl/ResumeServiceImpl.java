package com.career_assistant.resumeservice.service.impl;


import com.career_assistant.resumeservice.dto.response.DownloadResponse;
import com.career_assistant.resumeservice.dto.response.ResumeContentResponse;
import com.career_assistant.resumeservice.dto.response.ResumeResponse;
import com.career_assistant.resumeservice.dto.response.ResumeUploadResponse;
import com.career_assistant.resumeservice.entity.ResumeContent;
import com.career_assistant.resumeservice.entity.ResumeMetadata;
import com.career_assistant.resumeservice.exception.ResourceNotFoundException;
import com.career_assistant.resumeservice.exception.UnauthorizedAccessException;
import com.career_assistant.resumeservice.mapper.ResumeMapper;
import com.career_assistant.resumeservice.repository.ResumeContentRepository;
import com.career_assistant.resumeservice.repository.ResumeMetadataRepository;
import com.career_assistant.resumeservice.service.PdfParserService;
import com.career_assistant.resumeservice.service.ResumeService;
import com.career_assistant.resumeservice.service.StorageService;
import com.career_assistant.resumeservice.validation.FileValidator;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.Resource;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;



import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
@Slf4j
public class ResumeServiceImpl
        implements ResumeService {


    private final ResumeMetadataRepository metadataRepository;

    private final ResumeContentRepository contentRepository;

    private final StorageService storageService;

    private final PdfParserService parser;

    private final FileValidator validator;

    private final ResumeMapper mapper;


    @Override
    public ResumeUploadResponse upload(

            MultipartFile file, Jwt jwt){

        validator.validate(file);

        String storedFile = storageService.store(file);

        String extractedText = parser.extract(file);

        ResumeMetadata metadata =

                ResumeMetadata.builder()

                        .userId(jwt.getSubject())

                        .originalFileName(file.getOriginalFilename())

                        .storedFileName(storedFile)

                        .contentType(file.getContentType())

                        .fileSize(file.getSize())

                        .parsed(!extractedText.isBlank())

                        .uploadTime(LocalDateTime.now())

                        .build();

        metadata = metadataRepository.save(metadata);

        ResumeContent content =

                ResumeContent.builder()

                        .resume(metadata)

                        .extractedText(extractedText)

                        .createdAt(LocalDateTime.now())

                        .build();

        contentRepository.save(content);

        log.info(

                "Resume uploaded id={} user={}",

                metadata.getId(),

                jwt.getSubject()

        );

        return new ResumeUploadResponse(

                metadata.getId(),

                metadata.getOriginalFileName(),

                "SUCCESS",

                metadata.getUploadTime()

        );

    }

    @Override
    public List<ResumeResponse> getMyResumes(String userId) {

        return metadataRepository

                .findByUserId(userId)

                .stream()

                .map(mapper::toResponse)

                .toList();

    }

    @Override
    public Page<ResumeResponse> getMyResumes(String userId, Pageable pageable) {
        return metadataRepository
                .findByUserId(userId, pageable)
                .map(mapper :: toResponse);
    }

    @Override
    public ResumeResponse getResume(Long id, String userId) {

        ResumeMetadata resume = metadataRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Resume not found"));

        if (!resume.getUserId().equals(userId)) {

            throw new AccessDeniedException(

                    "Access denied"

            );

        }
        return mapper.toResponse(resume);

    }

    @Override
    public void deleteResume(Long id, String userId) {

        ResumeMetadata resume = metadataRepository
                .findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Resume not found"));


        if (!resume.getUserId().equals(userId)) {
            throw new AccessDeniedException("Access denied");
        }

        storageService.delete(resume.getStoredFileName());

        metadataRepository.delete(resume);

        log.info("Resume deleted id={} user={}", id, userId);

    }

    @Override
    public DownloadResponse downloadResume(Long id, String userId){

        ResumeMetadata resume = metadataRepository
                .findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Resume not found"));

        validateOwnership(resume, userId);


        Resource resource = storageService.load(resume.getStoredFileName());

        return new DownloadResponse(resource, resume.getOriginalFileName());

    }

    @Override
    public ResumeContentResponse getResumeContent(Long id, String userId){

        ResumeMetadata metadata = metadataRepository
                .findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Resume not found"));
        validateOwnership(metadata, userId);

        ResumeContent content = contentRepository
                .findByResume(metadata)
                .orElseThrow(() -> new ResourceNotFoundException("Resume content not found"));

        return new ResumeContentResponse(metadata.getId(), metadata.getOriginalFileName(), content.getExtractedText());

    }

    private void validateOwnership(ResumeMetadata resume, String userId
    ) {

        if (!resume.getUserId().equals(userId)) {
            throw new UnauthorizedAccessException(
                    "Access Denied"
            );

        }

    }
}
