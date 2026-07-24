package com.career_assistant.resumeservice.service.impl;

import com.career_assistant.resumeservice.exception.FileStorageException;
import com.career_assistant.resumeservice.service.StorageService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class LocalStorageService
        implements StorageService {

    @Value("${storage.location}")
    private String location;

    @Override
    public String store(
            MultipartFile file
    ) {

        if (file == null || file.isEmpty()) {

            throw new FileStorageException("Cannot store empty file");

        }

        try {

            Path uploadPath = Paths.get(location)
                            .toAbsolutePath()
                            .normalize();
            Files.createDirectories(uploadPath);

            String original = file.getOriginalFilename();

            String cleaned = StringUtils.cleanPath(original != null ? original : "unnamed");

            String filename = UUID.randomUUID()
                    .toString()
                    .replace("-", "")
                    +
                    "_"
                    +
                    cleaned;

            Path target = uploadPath.resolve(filename).normalize();

            if (!target.getParent().equals(uploadPath)) {

                throw new FileStorageException("Invalid path");
            }

            try (

                    InputStream input = file.getInputStream()) {

                Files.copy(input,
                        target,
                        StandardCopyOption.REPLACE_EXISTING

                );

            }

            return filename;

        } catch (IOException ex) {

            throw new FileStorageException(

                    "Failed storing file",
                    ex

            );

        }
    }

    @Override
    public void delete(String fileName) {
        try {
            Path target = Paths.get(location)

                            .resolve(fileName)

                            .normalize();
            Files.deleteIfExists(target);

        }

        catch (Exception ex) {

            throw new FileStorageException(

                    "Unable to delete file"

            );

        }

    }

    @Override
    public Resource load(String fileName) {


        try {
            // 1. Get the absolute, normalized base path
            Path basePath = Paths.get(location).toAbsolutePath().normalize();

            // 2. Resolve the requested file and normalize it
            Path file = basePath.resolve(fileName).normalize();



            // 3. SECURITY CHECK: Ensure the resolved file is inside the base directory
            if (!file.startsWith(basePath)) {
                throw new FileStorageException("Security violation: Cannot access file outside of target directory");
            }

            Resource resource = new UrlResource(file.toUri());

            if (resource.exists() && resource.isReadable()) {
                return resource;
            } else {
                throw new FileStorageException("File not found or is not readable");
            }

        } catch (Exception ex) {
            // 4. Pass the original exception 'ex' so you don't lose the stack trace for debugging
            throw new FileStorageException("Cannot load file: " + fileName, ex);
        }
    }

    @Override
    public Resource downloadResume(Long id, String userId) {
        return null;
    }


}