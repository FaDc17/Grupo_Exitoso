ALTER TABLE premios
    ADD COLUMN miembro_ganador_id VARCHAR(64);

ALTER TABLE frases
    ADD COLUMN autor_miembro_id VARCHAR(64);

UPDATE premios p
SET miembro_ganador_id = (
    SELECT m.miembro_id
    FROM miembros m
    WHERE m.contenido_id = p.contenido_id
      AND (
          lower(trim(p.ganador)) = lower(trim(m.nombre))
          OR lower(trim(p.ganador)) = lower(trim(m.apodo))
          OR strpos(lower(p.ganador), lower(trim(m.nombre))) > 0
      )
    ORDER BY
        CASE
            WHEN lower(trim(p.ganador)) = lower(trim(m.nombre)) THEN 0
            WHEN lower(trim(p.ganador)) = lower(trim(m.apodo)) THEN 1
            ELSE 2
        END,
        length(m.nombre) DESC
    LIMIT 1
);

UPDATE frases f
SET autor_miembro_id = (
    SELECT m.miembro_id
    FROM miembros m
    WHERE m.contenido_id = f.contenido_id
      AND (
          lower(trim(f.autor)) = lower(trim(m.nombre))
          OR lower(trim(f.autor)) = lower(trim(m.apodo))
      )
    ORDER BY
        CASE
            WHEN lower(trim(f.autor)) = lower(trim(m.nombre)) THEN 0
            ELSE 1
        END
    LIMIT 1
);

ALTER TABLE premios
    ADD CONSTRAINT fk_premios_miembro_ganador
    FOREIGN KEY (contenido_id, miembro_ganador_id)
    REFERENCES miembros (contenido_id, miembro_id)
    ON DELETE CASCADE;

ALTER TABLE frases
    ADD CONSTRAINT fk_frases_autor_miembro
    FOREIGN KEY (contenido_id, autor_miembro_id)
    REFERENCES miembros (contenido_id, miembro_id)
    ON DELETE CASCADE;

CREATE INDEX idx_premios_miembro_ganador
    ON premios (contenido_id, miembro_ganador_id);

CREATE INDEX idx_frases_autor_miembro
    ON frases (contenido_id, autor_miembro_id);

CREATE FUNCTION vincular_ganador_con_miembro() RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
    SELECT m.miembro_id
    INTO NEW.miembro_ganador_id
    FROM miembros m
    WHERE m.contenido_id = NEW.contenido_id
      AND (
          lower(trim(NEW.ganador)) = lower(trim(m.nombre))
          OR lower(trim(NEW.ganador)) = lower(trim(m.apodo))
          OR strpos(lower(NEW.ganador), lower(trim(m.nombre))) > 0
      )
    ORDER BY
        CASE
            WHEN lower(trim(NEW.ganador)) = lower(trim(m.nombre)) THEN 0
            WHEN lower(trim(NEW.ganador)) = lower(trim(m.apodo)) THEN 1
            ELSE 2
        END,
        length(m.nombre) DESC
    LIMIT 1;

    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_vincular_ganador_con_miembro
BEFORE INSERT OR UPDATE OF contenido_id, ganador ON premios
FOR EACH ROW
EXECUTE FUNCTION vincular_ganador_con_miembro();

CREATE FUNCTION vincular_autor_con_miembro() RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
    SELECT m.miembro_id
    INTO NEW.autor_miembro_id
    FROM miembros m
    WHERE m.contenido_id = NEW.contenido_id
      AND (
          lower(trim(NEW.autor)) = lower(trim(m.nombre))
          OR lower(trim(NEW.autor)) = lower(trim(m.apodo))
      )
    ORDER BY
        CASE
            WHEN lower(trim(NEW.autor)) = lower(trim(m.nombre)) THEN 0
            ELSE 1
        END
    LIMIT 1;

    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_vincular_autor_con_miembro
BEFORE INSERT OR UPDATE OF contenido_id, autor ON frases
FOR EACH ROW
EXECUTE FUNCTION vincular_autor_con_miembro();
