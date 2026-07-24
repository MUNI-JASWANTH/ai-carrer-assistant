package com.career_assistant.resumeservice.repository;

import com.career_assistant.resumeservice.entity.ResumeMetadata;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ResumeMetadataRepository
        extends JpaRepository<ResumeMetadata,Long> {

    List<ResumeMetadata> findByUserId(String userId);

   Page<ResumeMetadata> findByUserId(String userId, Pageable pageable);
}