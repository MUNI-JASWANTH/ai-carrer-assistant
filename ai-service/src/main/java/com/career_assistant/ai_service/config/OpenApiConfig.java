package com.career_assistant.ai_service.config;

import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import io.swagger.v3.oas.models.ExternalDocumentation;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
@SecurityScheme(
        name = "Bearer Authentication",
        type = SecuritySchemeType.HTTP,
        scheme = "bearer",
        bearerFormat = "JWT"
)
public class OpenApiConfig {

    @Bean
    public OpenAPI careerAssistantOpenAPI() {

        return new OpenAPI()

                .addSecurityItem(new SecurityRequirement().addList("Bearer Authentication"))

                .info(
                        new Info()
                                .title("AI Career Assistant API")
                                .version("v1.0")
                                .description("""
                                        AI-powered Career Assistant Platform built using
                                        Spring Boot Microservices, Spring AI (Gemini),
                                        Keycloak OAuth2, OpenFeign and MySQL.
                                        
                                        Features:
                                        • Resume Analysis
                                        • Resume-Job Match
                                        • Cover Letter Generation
                                        • Interview Question Generation
                                        • Learning Roadmap Generation
                                        """)
                                .contact(
                                        new Contact()
                                                .name("Muni Jaswanth")
                                                .email("munimanupoti@gmail.com")
                                                .url("https://github.com/MUNI-JASWANTH")
                                )
                                .license(
                                        new License()
                                                .name("MIT License")
                                )
                )

                .externalDocs(
                        new ExternalDocumentation()
                                .description("Project Documentation")
                                .url("https://github.com/MUNI-JASWANTH")
                );
    }
}