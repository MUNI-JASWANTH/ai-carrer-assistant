package com.career_assistant.resumeservice.repository;

import com.career_assistant.resumeservice.entity.ResumeContent;
import com.career_assistant.resumeservice.entity.ResumeMetadata;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ResumeContentRepository
        extends JpaRepository<ResumeContent,Long> {

    Optional<ResumeContent>
    findByResumeId(Long resumeId);

    Optional<ResumeContent> findByResume(ResumeMetadata resume);

}