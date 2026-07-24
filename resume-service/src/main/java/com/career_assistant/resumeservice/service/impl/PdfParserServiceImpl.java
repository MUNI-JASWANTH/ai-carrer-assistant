package com.career_assistant.resumeservice.service.impl;

import com.career_assistant.resumeservice.exception.ResumeParsingException;
import com.career_assistant.resumeservice.service.PdfParserService;
import lombok.extern.slf4j.Slf4j;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@Service
@Slf4j
public class PdfParserServiceImpl
        implements PdfParserService {

    @Override
    public String extract(MultipartFile file) {

        try (

                PDDocument document = Loader.loadPDF(file.getBytes())
        )

        {

            PDFTextStripper stripper = new PDFTextStripper();

            String text = stripper.getText(document);

            if (text == null || text.isBlank()) {

                throw new ResumeParsingException("No extractable text found");

            }

            log.info(

                    "PDF parsed pages={} chars={}",
                    document.getNumberOfPages(),
                    text.length()
            );

            return text;

        }

        catch (IOException ex) {

            log.error("Failed parsing PDF {}", file.getOriginalFilename(), ex);

            throw new ResumeParsingException("Unable to parse resume", ex);

        }

    }

}