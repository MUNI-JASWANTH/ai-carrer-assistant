package com.career_assistant.resumeservice.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import org.springframework.context.annotation.Configuration;

@Configuration
@OpenAPIDefinition(
        info = @Info(
                title = "Resume Service API",
                version = "v1",
                description = "Resume Management APIs for AI Career Assistant Platform",
                contact = @Contact(
                        name = "Career Assistant Team",
                        email = "support@careerassistant.com"
                )
        )
)
public class OpenApiConfig {
}
