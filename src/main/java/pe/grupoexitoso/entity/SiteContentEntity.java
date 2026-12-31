package pe.grupoexitoso.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Version;

@Entity
@Table(name = "contenido_sitio")
public class SiteContentEntity {
    @Id
    @Column(length = 40)
    private String id;

    @Column(name = "contenido_json", nullable = false, columnDefinition = "text")
    private String content;

    @Version
    private Long version;

    protected SiteContentEntity() { }

    public SiteContentEntity(String id, String content) {
        this.id = id;
        this.content = content;
    }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
}
