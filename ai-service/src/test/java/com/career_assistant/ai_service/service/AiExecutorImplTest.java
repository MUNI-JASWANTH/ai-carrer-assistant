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
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AiExecutorImplTest {

    @Mock
    private ChatClientService chatClientService;

    @Mock
    private ObjectMapper objectMapper;

    @InjectMocks
    private AiExecutorImpl aiExecutor;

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

        String prompt = "Analyze Resume";

        String json = """
                {
                  "message":"Success"
                }
                """;

        TestResponse expected = new TestResponse("Success");

        when(chatClientService.call(prompt))
                .thenReturn(json);

        when(objectMapper.readValue(anyString(), eq(TestResponse.class)))
                .thenReturn(expected);

        TestResponse result =
                aiExecutor.execute(prompt, TestResponse.class);

        assertNotNull(result);
        assertEquals("Success", result.getMessage());

        verify(chatClientService).call(prompt);
        verify(objectMapper).readValue(anyString(), eq(TestResponse.class));
    }

    @Test
    void execute_ShouldCleanMarkdownBeforeParsing() throws Exception {

        String prompt = "Analyze Resume";

        String markdown = """
                ```json
                {
                  "message":"Success"
                }
                ```
                """;

        TestResponse expected = new TestResponse("Success");

        when(chatClientService.call(prompt))
                .thenReturn(markdown);

        when(objectMapper.readValue(anyString(), eq(TestResponse.class)))
                .thenReturn(expected);

        TestResponse result =
                aiExecutor.execute(prompt, TestResponse.class);

        assertNotNull(result);
        assertEquals("Success", result.getMessage());

        verify(chatClientService).call(prompt);
        verify(objectMapper).readValue(anyString(), eq(TestResponse.class));
    }

    @Test
    void execute_ShouldThrowAIServiceException_WhenObjectMapperFails() throws Exception {

        String prompt = "Analyze Resume";

        when(chatClientService.call(prompt))
                .thenReturn("{invalid json}");

        when(objectMapper.readValue(anyString(), eq(TestResponse.class)))
                .thenThrow(new RuntimeException("Parsing failed"));

        AIServiceException exception =
                assertThrows(
                        AIServiceException.class,
                        () -> aiExecutor.execute(prompt, TestResponse.class)
                );

        assertEquals("Failed to process AI response.", exception.getMessage());

        verify(chatClientService).call(prompt);
    }

    @Test
    void execute_ShouldThrowAIServiceException_WhenChatClientFails() {

        String prompt = "Analyze Resume";

        when(chatClientService.call(prompt))
                .thenThrow(new RuntimeException("Gemini unavailable"));

        AIServiceException exception =
                assertThrows(
                        AIServiceException.class,
                        () -> aiExecutor.execute(prompt, TestResponse.class)
                );

        assertEquals("Failed to process AI response.", exception.getMessage());

        verify(chatClientService).call(prompt);
    }

    @Test
    void executeText_ShouldReturnPlainText() {

        String prompt = "Generate Cover Letter";

        when(chatClientService.call(prompt))
                .thenReturn("This is a cover letter.");

        String result = aiExecutor.executeText(prompt);

        assertEquals("This is a cover letter.", result);

        verify(chatClientService).call(prompt);
    }

    @Test
    void executeText_ShouldCleanMarkdown() {

        String prompt = "Generate Cover Letter";

        when(chatClientService.call(prompt))
                .thenReturn("""
                        ```
                        Hello Candidate
                        ```
                        """);

        String result = aiExecutor.executeText(prompt);

        assertEquals("Hello Candidate", result);

        verify(chatClientService).call(prompt);
    }

    @Test
    void executeText_ShouldThrowAIServiceException_WhenChatClientFails() {

        String prompt = "Generate Cover Letter";

        when(chatClientService.call(prompt))
                .thenThrow(new RuntimeException("Gemini Error"));

        AIServiceException exception =
                assertThrows(
                        AIServiceException.class,
                        () -> aiExecutor.executeText(prompt)
                );

        assertEquals("Failed to generate AI response.", exception.getMessage());

        verify(chatClientService).call(prompt);
    }
}