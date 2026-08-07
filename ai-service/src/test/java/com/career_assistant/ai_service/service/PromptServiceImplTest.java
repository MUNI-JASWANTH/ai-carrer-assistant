package com.career_assistant.ai_service.service;

import com.career_assistant.ai_service.service.impl.PromptServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class PromptServiceImplTest {

    private PromptServiceImpl promptService;

    @BeforeEach
    void setUp() {
        promptService = new PromptServiceImpl();
    }

    @Test
    void resumeAnalysisPrompt_ShouldReturnPrompt() {

        String resume = "Java Spring Boot Developer";

        String prompt = promptService.resumeAnalysisPrompt(resume);

        assertNotNull(prompt);
        assertFalse(prompt.isBlank());

        // Ensure the resume content is included
        assertTrue(prompt.contains(resume));
    }

    @Test
    void jobMatchPrompt_ShouldReturnPrompt() {

        String resume = "Java Spring Boot";
        String jobDescription = "Looking for Spring Boot Developer";

        String prompt = promptService.jobMatchPrompt(
                resume,
                jobDescription
        );

        assertNotNull(prompt);
        assertFalse(prompt.isBlank());

        assertTrue(prompt.contains(resume));
        assertTrue(prompt.contains(jobDescription));
    }

    @Test
    void coverLetterPrompt_ShouldReturnPrompt() {

        String resume = "Java Developer";

        String company = "Google";

        String position = "Software Engineer";

        String jd = "Backend development using Java.";

        String prompt = promptService.coverLetterPrompt(
                resume,
                company,
                position,
                jd
        );

        assertNotNull(prompt);
        assertFalse(prompt.isBlank());

        assertTrue(prompt.contains(company));
        assertTrue(prompt.contains(position));
        assertTrue(prompt.contains(jd));
    }

    @Test
    void interviewPrompt_ShouldReturnPrompt() {

        String resume = "Java Developer";

        String role = "Backend Developer";

        Integer questions = 10;

        String prompt = promptService.interviewPrompt(
                resume,
                role,
                questions
        );

        assertNotNull(prompt);
        assertFalse(prompt.isBlank());

        assertTrue(prompt.contains(role));
        assertTrue(prompt.contains(String.valueOf(questions)));
    }

    @Test
    void learningRoadmapPrompt_ShouldReturnPrompt() {

        String resume = "Java Developer";

        String role = "Senior Java Developer";

        String prompt = promptService.learningRoadmapPrompt(
                resume,
                role
        );

        assertNotNull(prompt);
        assertFalse(prompt.isBlank());

        assertTrue(prompt.contains(role));
    }
}