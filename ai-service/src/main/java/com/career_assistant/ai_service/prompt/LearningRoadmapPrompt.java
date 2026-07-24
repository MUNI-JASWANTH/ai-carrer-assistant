package com.career_assistant.ai_service.prompt;

public final class LearningRoadmapPrompt {

    private LearningRoadmapPrompt(){}

    public static String build(
            String resume,
            String role){

        return """
You are an experienced Software Engineering Career Mentor.

Based on the candidate's resume and target role,
create a personalized learning roadmap.

Resume:

%s

Target Role:

%s

Return ONLY valid JSON.

Schema:

{
  "currentLevel":"",
  "targetRole":"",
  "estimatedCompletion":"",
  "roadmap":[
    {
      "step":1,
      "topic":"",
      "reason":"",
      "duration":""
    }
  ]
}

Rules:

- Give 6-10 ordered learning steps.
- Recommend practical technologies.
- Focus on Java Backend, Spring Boot, Microservices, SQL, Docker, Redis, Kafka, AWS, Kubernetes, CI/CD and System Design when appropriate.
- Duration should be realistic (e.g. "1 week", "2 weeks").
- Do not use markdown.
- Do not use triple backticks.
"""
                .formatted(
                        resume,
                        role
                );

    }

}