CREATE OR REPLACE FUNCTION vincular_ganador_con_miembro() RETURNS trigger
LANGUAGE plpgsql
AS $$
DECLARE
    selected_member_id VARCHAR(64);
BEGIN
    SELECT item->>'winnerMemberId'
    INTO selected_member_id
    FROM contenido_sitio c
    CROSS JOIN LATERAL jsonb_array_elements(
        COALESCE(c.contenido_json::jsonb->'awards', '[]'::jsonb)
    ) AS rows(item)
    WHERE c.id = NEW.contenido_id
      AND item->>'id' = NEW.premio_id
    LIMIT 1;

    IF selected_member_id IS NOT NULL THEN
        SELECT m.miembro_id
        INTO NEW.miembro_ganador_id
        FROM miembros m
        WHERE m.contenido_id = NEW.contenido_id
          AND m.miembro_id = selected_member_id;

        IF NEW.miembro_ganador_id IS NOT NULL THEN
            RETURN NEW;
        END IF;
    END IF;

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

CREATE OR REPLACE FUNCTION vincular_autor_con_miembro() RETURNS trigger
LANGUAGE plpgsql
AS $$
DECLARE
    selected_member_id VARCHAR(64);
BEGIN
    SELECT item->>'authorMemberId'
    INTO selected_member_id
    FROM contenido_sitio c
    CROSS JOIN LATERAL jsonb_array_elements(
        COALESCE(c.contenido_json::jsonb->'quotes', '[]'::jsonb)
    ) AS rows(item)
    WHERE c.id = NEW.contenido_id
      AND item->>'id' = NEW.frase_id
    LIMIT 1;

    IF selected_member_id IS NOT NULL THEN
        SELECT m.miembro_id
        INTO NEW.autor_miembro_id
        FROM miembros m
        WHERE m.contenido_id = NEW.contenido_id
          AND m.miembro_id = selected_member_id;

        IF NEW.autor_miembro_id IS NOT NULL THEN
            RETURN NEW;
        END IF;
    END IF;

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

UPDATE contenido_sitio c
SET contenido_json = jsonb_set(
    jsonb_set(
        c.contenido_json::jsonb,
        '{awards}',
        COALESCE(
            (
                SELECT jsonb_agg(
                    CASE
                        WHEN p.miembro_ganador_id IS NULL THEN award.item
                        ELSE award.item || jsonb_build_object('winnerMemberId', p.miembro_ganador_id)
                    END
                    ORDER BY award.ordinal
                )
                FROM jsonb_array_elements(
                    COALESCE(c.contenido_json::jsonb->'awards', '[]'::jsonb)
                ) WITH ORDINALITY AS award(item, ordinal)
                LEFT JOIN premios p
                    ON p.contenido_id = c.id
                   AND p.premio_id = award.item->>'id'
            ),
            '[]'::jsonb
        ),
        true
    ),
    '{quotes}',
    COALESCE(
        (
            SELECT jsonb_agg(
                CASE
                    WHEN q.autor_miembro_id IS NULL THEN quote.item
                    ELSE quote.item || jsonb_build_object('authorMemberId', q.autor_miembro_id)
                END
                ORDER BY quote.ordinal
            )
            FROM jsonb_array_elements(
                COALESCE(c.contenido_json::jsonb->'quotes', '[]'::jsonb)
            ) WITH ORDINALITY AS quote(item, ordinal)
            LEFT JOIN frases q
                ON q.contenido_id = c.id
               AND q.frase_id = quote.item->>'id'
        ),
        '[]'::jsonb
    ),
    true
)::text;

DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM premios WHERE miembro_ganador_id IS NULL)
       OR EXISTS (SELECT 1 FROM frases WHERE autor_miembro_id IS NULL) THEN
        RAISE EXCEPTION 'Todos los premios y frases deben estar vinculados a un miembro.';
    END IF;
END;
$$;

ALTER TABLE premios
    ALTER COLUMN miembro_ganador_id SET NOT NULL;

ALTER TABLE frases
    ALTER COLUMN autor_miembro_id SET NOT NULL;
