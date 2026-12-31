package pe.grupoexitoso.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.grupoexitoso.entity.SiteContentEntity;

public interface SiteContentRepository extends JpaRepository<SiteContentEntity, String> { }
