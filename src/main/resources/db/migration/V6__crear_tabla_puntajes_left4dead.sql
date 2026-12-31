CREATE TABLE personas_mencionadas_left4dead (
    contenido_id VARCHAR(40) NOT NULL REFERENCES contenido_sitio(id) ON DELETE CASCADE,
    persona_id VARCHAR(64) NOT NULL,
    orden INTEGER NOT NULL,
    nombre TEXT NOT NULL CHECK (length(btrim(nombre)) > 0),
    PRIMARY KEY (contenido_id, persona_id),
    CONSTRAINT uq_personas_left4dead_orden UNIQUE (contenido_id, orden)
);

CREATE UNIQUE INDEX uq_personas_left4dead_nombre
    ON personas_mencionadas_left4dead (contenido_id, lower(btrim(nombre)));

CREATE TABLE puntajes_left4dead (
    contenido_id VARCHAR(40) NOT NULL REFERENCES contenido_sitio(id) ON DELETE CASCADE,
    puntaje_id VARCHAR(64) NOT NULL,
    orden INTEGER NOT NULL,
    persona_id VARCHAR(64) NOT NULL,
    puntos INTEGER NOT NULL CHECK (puntos >= 0),
    PRIMARY KEY (contenido_id, puntaje_id),
    CONSTRAINT uq_puntajes_left4dead_orden UNIQUE (contenido_id, orden),
    CONSTRAINT fk_puntajes_left4dead_persona
        FOREIGN KEY (contenido_id, persona_id)
        REFERENCES personas_mencionadas_left4dead (contenido_id, persona_id)
        ON DELETE CASCADE
);

CREATE INDEX idx_puntajes_left4dead_persona
    ON puntajes_left4dead (contenido_id, persona_id);

CREATE OR REPLACE FUNCTION sincronizar_puntajes_left4dead() RETURNS trigger
LANGUAGE plpgsql
AS $$
DECLARE
    doc JSONB;
BEGIN
    doc := NEW.contenido_json::jsonb;

    DELETE FROM puntajes_left4dead WHERE contenido_id = NEW.id;
    DELETE FROM personas_mencionadas_left4dead WHERE contenido_id = NEW.id;

    INSERT INTO personas_mencionadas_left4dead (contenido_id, persona_id, orden, nombre)
    SELECT NEW.id, item->>'id', ordinal::INTEGER, btrim(COALESCE(item->>'name', ''))
    FROM jsonb_array_elements(
        COALESCE(doc #> '{left4dead,people}', '[]'::jsonb)
    ) WITH ORDINALITY AS rows(item, ordinal);

    INSERT INTO puntajes_left4dead (contenido_id, puntaje_id, orden, persona_id, puntos)
    SELECT NEW.id, item->>'id', ordinal::INTEGER, item->>'personId',
        (item->>'points')::INTEGER
    FROM jsonb_array_elements(
        COALESCE(doc #> '{left4dead,scores}', '[]'::jsonb)
    ) WITH ORDINALITY AS rows(item, ordinal);

    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_sincronizar_puntajes_left4dead
AFTER INSERT OR UPDATE ON contenido_sitio
FOR EACH ROW
EXECUTE FUNCTION sincronizar_puntajes_left4dead();

UPDATE contenido_sitio
SET contenido_json = jsonb_set(
    contenido_json::jsonb,
    '{left4dead}',
    '{"people":[],"scores":[]}'::jsonb,
    true
)::text
WHERE NOT (contenido_json::jsonb ? 'left4dead');
