package pe.grupoexitoso.controller;

import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.access.prepost.PreAuthorize;
import pe.grupoexitoso.service.ContentService;

@RestController
@RequestMapping("/api/content")
public class ContentController {
    private final ContentService contentService;

    public ContentController(ContentService contentService) {
        this.contentService = contentService;
    }

    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public JsonNode getContent() {
        return contentService.getContent();
    }

    @PutMapping
    @PreAuthorize("hasRole('ADMIN')")
    public JsonNode updateContent(@RequestBody JsonNode content) {
        return contentService.updateContent(content);
    }
}
