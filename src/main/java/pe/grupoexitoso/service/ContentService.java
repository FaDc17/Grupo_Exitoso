package pe.grupoexitoso.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.grupoexitoso.entity.SiteContentEntity;
import pe.grupoexitoso.repository.SiteContentRepository;

@Service
public class ContentService {
    private final SiteContentRepository repository;
    private final ObjectMapper objectMapper;

    public ContentService(SiteContentRepository repository, ObjectMapper objectMapper) {
        this.repository = repository;
        this.objectMapper = objectMapper;
    }

    @Transactional(readOnly = true)
    public JsonNode getContent() {
        return repository.findById("site").map(row -> read(row.getContent())).orElseThrow();
    }

    @Transactional
    public JsonNode updateContent(JsonNode content) {
        if (content == null || !content.isObject()) {
            throw new IllegalArgumentException("El contenido debe ser un objeto JSON.");
        }
        String json;
        try {
            json = objectMapper.writeValueAsString(content);
        } catch (Exception exception) {
            throw new IllegalArgumentException("No se pudo serializar el contenido.", exception);
        }
        SiteContentEntity row = repository.findById("site").orElseGet(() -> new SiteContentEntity("site", json));
        row.setContent(json);
        repository.save(row);
        return content;
    }

    private JsonNode read(String json) {
        try {
            return objectMapper.readTree(json);
        } catch (Exception exception) {
            throw new IllegalStateException("El contenido almacenado no es JSON válido.", exception);
        }
    }
}
