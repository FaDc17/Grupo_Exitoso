package pe.grupoexitoso.controller;

import java.util.Map;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import pe.grupoexitoso.service.CloudinaryImageService;

@RestController
@RequestMapping("/api/admin/images")
@PreAuthorize("hasRole('ADMIN')")
public class ImageUploadController {
    private final CloudinaryImageService imageService;

    public ImageUploadController(CloudinaryImageService imageService) {
        this.imageService = imageService;
    }

    @PostMapping
    public Map<String, String> upload(@RequestParam("file") MultipartFile file) {
        return Map.of("url", imageService.upload(file));
    }
}
