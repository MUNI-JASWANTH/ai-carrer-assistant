package com.career_assistant.ai_service.dto.response;

import java.util.List;

public record InterviewResponse(

        List<InterviewQuestion> questions

) {}