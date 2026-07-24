package com.career_assistant.ai_service.prompt;

public final
class InterviewPrompt {

    private InterviewPrompt(){}

    public static String build(
            String resume,
            String role,
            Integer count){

        return """
You are a Senior Java Backend Interviewer.

Generate interview questions for the candidate.

Target Role:

%s

Generate exactly %d questions.

Resume:

%s

Return ONLY valid JSON.

Schema:

{
  "questions":[
    {
      "question":"",
      "difficulty":"",
      "topic":""
    }
  ]
}

Rules:

- difficulty should be Easy, Medium or Hard.
- Topics should include Java, Spring Boot, SQL, REST APIs, Microservices, Docker, Security, Kafka, Redis, DSA and System Design whenever applicable.
- Do not return markdown.
- Do not use triple backticks.
"""
                .formatted(
                        role,
                        count,
                        resume
                );

    }

}