package com.career_assistant.ai_service.prompt;

public final class CoverLetterPrompt {

    private CoverLetterPrompt(){}

    public static String build(
            String resume,
            String company,
            String position,
            String jobDescription){

        return """
You are an expert technical recruiter.

Write a professional cover letter.

Candidate Resume:

%s

Company:

%s

Position:

%s

Job Description:

%s

Requirements:

- Professional tone
- Around 350 words
- Mention candidate strengths
- Match resume with job description
- No markdown
- Return only the cover letter text

"""
                .formatted(
                        resume,
                        company,
                        position,
                        jobDescription
                );

    }

}