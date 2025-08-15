package com.example.shop.service;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.cloud.storage.Blob;
import com.google.cloud.storage.Bucket;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import com.google.firebase.cloud.StorageClient;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import javax.annotation.PostConstruct;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;
import java.util.UUID;

@Service
public class StorageService {

    @Value("${firebase.project-id}")
    private String projectId;

    @Value("${firebase.bucket}")
    private String bucketName;

    @Value("${firebase.cred.base64}")
    private String firebaseCredBase64;

    @PostConstruct
    public void initialize() {
        try {
            if (FirebaseApp.getApps().isEmpty() && !firebaseCredBase64.isEmpty()) {
                byte[] credBytes = Base64.getDecoder().decode(firebaseCredBase64);
                GoogleCredentials credentials = GoogleCredentials.fromStream(new ByteArrayInputStream(credBytes));
                
                FirebaseOptions options = FirebaseOptions.builder()
                        .setCredentials(credentials)
                        .setStorageBucket(bucketName)
                        .build();
                
                FirebaseApp.initializeApp(options);
            }
        } catch (Exception e) {
            System.err.println("Failed to initialize Firebase: " + e.getMessage());
            // Continue without Firebase for local development
        }
    }

    public List<String> uploadFiles(List<MultipartFile> files, Long productId) throws IOException {
        List<String> urls = new ArrayList<>();
        
        if (FirebaseApp.getApps().isEmpty()) {
            // For local development without Firebase
            for (MultipartFile file : files) {
                String mockUrl = "https://via.placeholder.com/400x300?text=" + file.getOriginalFilename();
                urls.add(mockUrl);
            }
            return urls;
        }

        try {
            Bucket bucket = StorageClient.getInstance().bucket();
            
            for (MultipartFile file : files) {
                String fileName = generateFileName(file.getOriginalFilename(), productId);
                
                Blob blob = bucket.create(fileName, file.getBytes(), file.getContentType());
                
                // Make the file publicly readable
                blob.createAcl(com.google.cloud.storage.Acl.of(
                    com.google.cloud.storage.Acl.User.ofAllUsers(), 
                    com.google.cloud.storage.Acl.Role.READER
                ));
                
                String url = String.format("https://storage.googleapis.com/%s/%s", bucketName, fileName);
                urls.add(url);
            }
        } catch (Exception e) {
            throw new IOException("Failed to upload files to Firebase Storage", e);
        }
        
        return urls;
    }

    public void deleteFile(String fileUrl) {
        if (FirebaseApp.getApps().isEmpty()) {
            return; // Skip deletion for local development
        }

        try {
            // Extract file name from URL
            String fileName = extractFileNameFromUrl(fileUrl);
            if (fileName != null) {
                Bucket bucket = StorageClient.getInstance().bucket();
                bucket.get(fileName).delete();
            }
        } catch (Exception e) {
            System.err.println("Failed to delete file: " + e.getMessage());
        }
    }

    private String generateFileName(String originalFileName, Long productId) {
        String extension = "";
        if (originalFileName != null && originalFileName.contains(".")) {
            extension = originalFileName.substring(originalFileName.lastIndexOf("."));
        }
        return String.format("products/%d/%s%s", productId, UUID.randomUUID().toString(), extension);
    }

    private String extractFileNameFromUrl(String url) {
        if (url != null && url.contains(bucketName)) {
            String[] parts = url.split(bucketName + "/");
            if (parts.length > 1) {
                return parts[1];
            }
        }
        return null;
    }
}
