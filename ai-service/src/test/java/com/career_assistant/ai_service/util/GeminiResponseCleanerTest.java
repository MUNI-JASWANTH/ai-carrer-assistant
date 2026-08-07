package com.career_assistant.ai_service.util;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class GeminiResponseCleanerTest {

    @Test
    void shouldReturnEmptyString_WhenResponseIsNull() {

        // Act
        String result = GeminiResponseCleaner.clean(null);

        // Assert
        assertEquals("", result);
    }

    @Test
    void shouldReturnEmptyString_WhenResponseIsEmpty() {

        // Act
        String result = GeminiResponseCleaner.clean("");

        // Assert
        assertEquals("", result);
    }

    @Test
    void shouldReturnTrimmedText_WhenNoMarkdownExists() {

        // Arrange
        String response = "   Hello Gemini   ";

        // Act
        String result = GeminiResponseCleaner.clean(response);

        // Assert
        assertEquals("Hello Gemini", result);
    }

    @Test
    void shouldRemoveMarkdownFence() {

        // Arrange
        String response = """
                ```
                Hello World
                ```
                """;

        // Act
        String result = GeminiResponseCleaner.clean(response);

        // Assert
        assertEquals("Hello World", result);
    }

    @Test
    void shouldRemoveJsonMarkdownFence() {

        // Arrange
        String response = """
                ```json
                {
                    "name":"Munim"
                }
                ```
                """;

        // Act
        String result = GeminiResponseCleaner.clean(response);

        // Assert
        assertEquals("""
                {
                    "name":"Munim"
                }
                """.trim(), result);
    }

    @Test
    void shouldRemoveJavaMarkdownFence() {

        // Arrange
        String response = """
                ```java
                System.out.println("Hello");
                ```
                """;

        // Act
        String result = GeminiResponseCleaner.clean(response);

        // Assert
        assertEquals(
                "System.out.println(\"Hello\");",
                result
        );
    }

    @Test
    void shouldNotModifyPlainJson() {

        // Arrange
        String response = """
                {
                    "score":95
                }
                """;

        // Act
        String result = GeminiResponseCleaner.clean(response);

        // Assert
        assertEquals(response.trim(), result);
    }

}