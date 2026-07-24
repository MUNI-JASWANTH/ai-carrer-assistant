package com.career_assistant.resumeservice.validation;

import com.career_assistant.resumeservice.exception.InvalidFileException;
import com.career_assistant.resumeservice.util.FileConstants;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

@Component
public class FileValidator {

    public void validate(MultipartFile file) {

        if (file == null || file.isEmpty()) {
            throw new InvalidFileException("File cannot be empty");

        }

        if (file.getSize() > FileConstants.MAX_FILE_SIZE) {

            throw new InvalidFileException("Maximum file size is 10MB");

        }

        if (!FileConstants.PDF.equals(file.getContentType())) {

            throw new InvalidFileException("Only PDF files allowed");

        }

    }

}
