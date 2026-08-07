package com.career_assistant.ai_service.service;

import com.career_assistant.ai_service.exception.AIServiceException;
import com.career_assistant.ai_service.service.impl.AiExecutorImpl;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AiExecutorImplTest {

    @Mock
    private ChatClientService chatClientService;

    @Mock
    private ObjectMapper objectMapper;

    @InjectMocks
    private AiExecutorImpl aiExecutor;

    /**
     * Dummy DTO used for testing.
     */
    static class TestResponse {
        private String message;

        public TestResponse() {
        }

        public TestResponse(String message) {
            this.message = message;
        }

        public String getMessage() {
            return message;
        }

        public void setMessage(String message) {
            this.message = message;
        }
    }

    @Test
    void execute_ShouldReturnParsedObject_WhenResponseIsValid() throws Exception {

        // Arrange
        String prompt = "Analyze Resume";

        String json = """
                {
                  "message":"Success"
                }
                """;

        TestResponse expected = new TestResponse("Success");

        when(chatClientService.call(prompt))
                .thenReturn(json);

        when(objectMapper.readValue(json, TestResponse.class))
                .thenReturn(expected);

        // Act
        TestResponse result =
                aiExecutor.execute(prompt, TestResponse.class);

        // Assert
        assertNotNull(result);
        assertEquals("Success", result.getMessage());

        verify(chatClientService).call(prompt);
        verify(objectMapper).readValue(json, TestResponse.class);
    }

    @Test
    void execute_ShouldCleanMarkdownBeforeParsing() throws Exception {

        // Arrange
        String prompt = "Analyze Resume";

        String markdownJson = """
                ```json
                {
                  "message":"Success"
                }
                ```
                """;

        String cleanedJson = """
                {
                  "message":"Success"
                }
                """;

        TestResponse expected = new TestResponse("Success");

        when(chatClientService.call(prompt))
                .thenReturn(markdownJson);

        when(objectMapper.readValue(cleanedJson, TestResponse.class))
                .thenReturn(expected);

        // Act
        TestResponse result =
                aiExecutor.execute(prompt, TestResponse.class);

        // Assert
        assertNotNull(result);
        assertEquals("Success", result.getMessage());

        verify(chatClientService).call(prompt);
        verify(objectMapper).readValue(cleanedJson, TestResponse.class);
    }

    @Test
    void execute_ShouldThrowAIServiceException_WhenObjectMapperFails() throws Exception {

        // Arrange
        String prompt = "Analyze Resume";

        String json = "{invalid json}";

        when(chatClientService.call(prompt))
                .thenReturn(json);

        when(objectMapper.readValue(json, TestResponse.class))
                .thenThrow(new RuntimeException("Parsing failed"));

        // Act & Assert
        AIServiceException exception =
                assertThrows(
                        AIServiceException.class,
                        () -> aiExecutor.execute(prompt, TestResponse.class)
                );

        assertEquals(
                "Failed to process AI response.",
                exception.getMessage()
        );

        verify(chatClientService).call(prompt);
    }

    @Test
    void execute_ShouldThrowAIServiceException_WhenChatClientFails() {

        // Arrange
        String prompt = "Analyze Resume";

        when(chatClientService.call(prompt))
                .thenThrow(new RuntimeException("Gemini unavailable"));

        // Act & Assert
        AIServiceException exception =
                assertThrows(
                        AIServiceException.class,
                        () -> aiExecutor.execute(prompt, TestResponse.class)
                );

        assertEquals(
                "Failed to process AI response.",
                exception.getMessage()
        );

        verify(chatClientService).call(prompt);
    }

    @Test
    void executeText_ShouldReturnPlainText() {

        // Arrange
        String prompt = "Generate Cover Letter";

        String response = "This is a cover letter.";

        when(chatClientService.call(prompt))
                .thenReturn(response);

        // Act
        String result = aiExecutor.executeText(prompt);

        // Assert
        assertEquals(response, result);

        verify(chatClientService).call(prompt);
    }

    @Test
    void executeText_ShouldCleanMarkdown() {

        // Arrange
        String prompt = "Generate Cover Letter";

        String markdown = """
                ```
                Hello Candidate
                ```
                """;

        when(chatClientService.call(prompt))
                .thenReturn(markdown);

        // Act
        String result =
                aiExecutor.executeText(prompt);

        // Assert
        assertEquals("Hello Candidate", result);

        verify(chatClientService).call(prompt);
    }

    @Test
    void executeText_ShouldThrowAIServiceException_WhenChatClientFails() {

        // Arrange
        String prompt = "Generate Cover Letter";

        when(chatClientService.call(prompt))
                .thenThrow(new RuntimeException("Gemini Error"));

        // Act & Assert
        AIServiceException exception =
                assertThrows(
                        AIServiceException.class,
                        () -> aiExecutor.executeText(prompt)
                );

        assertEquals(
                "Failed to generate AI response.",
                exception.getMessage()
        );

        verify(chatClientService).call(prompt);
    }

}