package com.career_assistant.ai_service.prompt;

public final class JobMatchPrompt {

    private JobMatchPrompt() {}

    public static String build(String resume,
                               String jobDescription) {

        return """
You are an ATS System and Senior Technical Recruiter.

Compare the resume against the job description.

Return ONLY valid JSON.

Never use markdown.

Schema:

{
  "matchScore":0,
  "keywordCoverage":0,
  "matchingSkills":[],
  "missingSkills":[],
  "strengths":[],
  "improvements":[],
  "interviewFocus":[],
  "summary":""
}

Rules:

1. matchScore must be between 0 and 100.
2. keywordCoverage must be between 0 and 100.
3. matchingSkills = skills already present.
4. missingSkills = required but missing.
5. improvements = concrete resume improvements.
6. interviewFocus = topics the candidate should revise.
7. summary = 3–5 sentences.

Resume:

%s

Job Description:

%s
""".formatted(resume, jobDescription);

    }

}