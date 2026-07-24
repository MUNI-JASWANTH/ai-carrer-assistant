package com.career_assistant.resumeservice.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "resume_metadata")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ResumeMetadata {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String userId;

    private String originalFileName;

    private String storedFileName;

    private Long fileSize;

    private String contentType;

    private Boolean parsed;

    private LocalDateTime uploadTime;

    @OneToOne(
            mappedBy = "resume",
            cascade = CascadeType.ALL,
            fetch = FetchType.LAZY
    )
    private ResumeContent content;

}