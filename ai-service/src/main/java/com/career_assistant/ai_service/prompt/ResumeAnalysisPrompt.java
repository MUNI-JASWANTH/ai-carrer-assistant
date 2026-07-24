package com.career_assistant.ai_service.prompt;

public final class ResumeAnalysisPrompt {

    private ResumeAnalysisPrompt(){}

    public static String build(String resume){

        return """
You are an ATS Expert and Senior Technical Interviewer, and Career Coach.

Analyze the following resume.

Return ONLY valid JSON.

Do not use markdown.

Do not use triple backticks.

Do not explain anything.

JSON Format:

{
  "atsScore": 0,
  "skills": [],
  "missingSkills": [],
  "strengths": [],
  "weaknesses": [],
  "careerSuggestions": [],
  "learningRoadmap": [],
  "interviewQuestions": [],
  "summary":""
}

Rules:

1. ATS score must be between 0 and 100.
2. Skills should include technical skills found in the resume.
3. Missing skills should be important technologies that would improve employability.
4. Strengths should summarize the candidate's positives.
5. Weaknesses should identify improvement areas.
6. Career suggestions should recommend suitable job roles.
7. Learning roadmap should contain technologies to learn in order.
8. Interview questions should focus on resume and the job description.
9. Summary should be 3-5 sentences.

Resume:

%s

""".formatted(resume);

    }

}