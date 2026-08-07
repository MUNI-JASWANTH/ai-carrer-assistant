package com.career_assistant.ai_service.service;

import com.career_assistant.ai_service.exception.AIServiceException;
import com.career_assistant.ai_service.service.impl.AiExecutorImpl;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.eq;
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

        doReturn(expected)
                .when(objectMapper)
                .readValue(any(String.class), eq(TestResponse.class));

        TestResponse result =
                aiExecutor.execute(prompt, TestResponse.class);

        assertNotNull(result);
        assertEquals("Success", result.getMessage());

        ArgumentCaptor<String> captor =
                ArgumentCaptor.forClass(String.class);

        verify(objectMapper)
                .readValue(captor.capture(), eq(TestResponse.class));

        assertEquals(json.trim(), captor.getValue());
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

        String cleaned = """
                {
                  "message":"Success"
                }
                """.trim();

        TestResponse expected = new TestResponse("Success");

        when(chatClientService.call(prompt))
                .thenReturn(markdown);

        doReturn(expected)
                .when(objectMapper)
                .readValue(any(String.class), eq(TestResponse.class));

        TestResponse result =
                aiExecutor.execute(prompt, TestResponse.class);

        assertNotNull(result);
        assertEquals("Success", result.getMessage());

        ArgumentCaptor<String> captor =
                ArgumentCaptor.forClass(String.class);

        verify(objectMapper)
                .readValue(captor.capture(), eq(TestResponse.class));

        assertEquals(cleaned, captor.getValue());
    }

    @Test
    void execute_ShouldThrowAIServiceException_WhenObjectMapperFails() throws Exception {

        String prompt = "Analyze Resume";

        when(chatClientService.call(prompt))
                .thenReturn("{invalid json}");

        doThrow(new RuntimeException("Parsing failed"))
                .when(objectMapper)
                .readValue(any(String.class), eq(TestResponse.class));

        AIServiceException exception =
                assertThrows(
                        AIServiceException.class,
                        () -> aiExecutor.execute(prompt, TestResponse.class)
                );

        assertEquals(
                "Failed to process AI response.",
                exception.getMessage()
        );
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

        assertEquals(
                "Failed to process AI response.",
                exception.getMessage()
        );
    }

    @Test
    void executeText_ShouldReturnPlainText() {

        String prompt = "Generate Cover Letter";

        when(chatClientService.call(prompt))
                .thenReturn("This is a cover letter.");

        String result =
                aiExecutor.executeText(prompt);

        assertEquals(
                "This is a cover letter.",
                result
        );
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

        String result =
                aiExecutor.executeText(prompt);

        assertEquals(
                "Hello Candidate",
                result
        );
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

        assertEquals(
                "Failed to generate AI response.",
                exception.getMessage()
        );
    }
}