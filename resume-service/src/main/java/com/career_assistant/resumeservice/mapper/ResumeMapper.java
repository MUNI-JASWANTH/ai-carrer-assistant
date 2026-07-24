package com.career_assistant.resumeservice.mapper;

import com.career_assistant.resumeservice.dto.response.ResumeResponse;
import com.career_assistant.resumeservice.entity.ResumeMetadata;
import org.springframework.stereotype.Component;

@Component
public class ResumeMapper {

    public ResumeResponse toResponse(
            ResumeMetadata resume
    ){

        return new ResumeResponse(

                resume.getId(),

                resume.getOriginalFileName(),

                resume.getFileSize(),

                resume.getUploadTime(),

                resume.getParsed()

        );

    }

}
