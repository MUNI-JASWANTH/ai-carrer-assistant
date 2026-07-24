package com.career_assistant.ai_service.config;


import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import org.springframework.context.annotation.Configuration;

@Configuration
@OpenAPIDefinition(
        info = @Info(
                title = "AI-SERVICE API",
                version = "v1",
                description = "AI-SERVICE API's FOR Ai-career-assistant-platform",
                contact = @Contact(
                        name = "Career Assistant Team",
                        email = "support@careerassistant.com"
                )
        )
)
public class OpenApiConfig {
}
