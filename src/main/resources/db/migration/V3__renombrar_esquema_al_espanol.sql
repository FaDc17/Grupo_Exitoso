DROP TRIGGER trg_sync_site_content_relations ON site_content;
DROP FUNCTION sync_site_content_relations();

ALTER TABLE app_users RENAME TO usuarios;
ALTER TABLE usuarios RENAME COLUMN name TO nombre;
ALTER TABLE usuarios RENAME COLUMN email TO correo;
ALTER TABLE usuarios RENAME COLUMN password_hash TO hash_contrasena;
ALTER TABLE usuarios RENAME COLUMN role TO rol;
ALTER TABLE usuarios RENAME CONSTRAINT uk_app_users_name TO uq_usuarios_nombre;
ALTER TABLE usuarios RENAME CONSTRAINT uk_app_users_email TO uq_usuarios_correo;

ALTER TABLE site_content RENAME TO contenido_sitio;
ALTER TABLE contenido_sitio RENAME COLUMN content TO contenido_json;

ALTER TABLE site_hero RENAME TO portada_sitio;
ALTER TABLE portada_sitio RENAME COLUMN site_id TO contenido_id;
ALTER TABLE portada_sitio RENAME COLUMN label TO etiqueta;
ALTER TABLE portada_sitio RENAME COLUMN title TO titulo;
ALTER TABLE portada_sitio RENAME COLUMN subtitle TO subtitulo;
ALTER TABLE portada_sitio RENAME COLUMN welcome TO bienvenida;
ALTER TABLE portada_sitio RENAME COLUMN button1 TO boton_1;
ALTER TABLE portada_sitio RENAME COLUMN button1_link TO enlace_boton_1;
ALTER TABLE portada_sitio RENAME COLUMN button2 TO boton_2;
ALTER TABLE portada_sitio RENAME COLUMN button2_link TO enlace_boton_2;
ALTER TABLE portada_sitio RENAME COLUMN stats TO estadisticas;
ALTER TABLE portada_sitio RENAME COLUMN image TO imagen;
ALTER TABLE portada_sitio RENAME COLUMN marquee TO cintillo;

ALTER TABLE site_members RENAME TO miembros;
ALTER TABLE miembros RENAME COLUMN site_id TO contenido_id;
ALTER TABLE miembros RENAME COLUMN member_id TO miembro_id;
ALTER TABLE miembros RENAME COLUMN position TO orden;
ALTER TABLE miembros RENAME COLUMN name TO nombre;
ALTER TABLE miembros RENAME COLUMN photo TO foto;
ALTER TABLE miembros RENAME COLUMN nick TO apodo;
ALTER TABLE miembros RENAME COLUMN career TO carrera;
ALTER TABLE miembros RENAME COLUMN state TO estado;
ALTER TABLE miembros RENAME COLUMN description TO descripcion;
ALTER TABLE miembros RENAME COLUMN message TO mensaje;
ALTER TABLE miembros RENAME COLUMN message_date TO fecha_mensaje;
ALTER TABLE miembros RENAME COLUMN message_count TO cantidad_mensajes;
ALTER TABLE miembros RENAME CONSTRAINT uk_site_members_position TO uq_miembros_orden;

ALTER TABLE site_awards RENAME TO premios;
ALTER TABLE premios RENAME COLUMN site_id TO contenido_id;
ALTER TABLE premios RENAME COLUMN award_id TO premio_id;
ALTER TABLE premios RENAME COLUMN position TO orden;
ALTER TABLE premios RENAME COLUMN category TO categoria;
ALTER TABLE premios RENAME COLUMN winner TO ganador;
ALTER TABLE premios RENAME COLUMN photo TO foto;
ALTER TABLE premios RENAME COLUMN description TO descripcion;
ALTER TABLE premios RENAME COLUMN evidence TO evidencia;
ALTER TABLE premios RENAME CONSTRAINT uk_site_awards_position TO uq_premios_orden;

ALTER TABLE site_moments RENAME TO momentos;
ALTER TABLE momentos RENAME COLUMN site_id TO contenido_id;
ALTER TABLE momentos RENAME COLUMN moment_id TO momento_id;
ALTER TABLE momentos RENAME COLUMN position TO orden;
ALTER TABLE momentos RENAME COLUMN date_label TO fecha;
ALTER TABLE momentos RENAME COLUMN title TO titulo;
ALTER TABLE momentos RENAME COLUMN context TO contexto;
ALTER TABLE momentos RENAME COLUMN quotes TO citas;
ALTER TABLE momentos RENAME COLUMN photo TO foto;
ALTER TABLE momentos RENAME CONSTRAINT uk_site_moments_position TO uq_momentos_orden;

ALTER TABLE site_quotes RENAME TO frases;
ALTER TABLE frases RENAME COLUMN site_id TO contenido_id;
ALTER TABLE frases RENAME COLUMN quote_id TO frase_id;
ALTER TABLE frases RENAME COLUMN position TO orden;
ALTER TABLE frases RENAME COLUMN quote_text TO frase;
ALTER TABLE frases RENAME COLUMN author TO autor;
ALTER TABLE frases RENAME COLUMN date_label TO fecha;
ALTER TABLE frases RENAME COLUMN context TO contexto;
ALTER TABLE frases RENAME CONSTRAINT uk_site_quotes_position TO uq_frases_orden;

ALTER TABLE site_gaming_settings RENAME TO configuracion_juegos;
ALTER TABLE configuracion_juegos RENAME COLUMN site_id TO contenido_id;
ALTER TABLE configuracion_juegos RENAME COLUMN title TO titulo;
ALTER TABLE configuracion_juegos RENAME COLUMN subtitle TO subtitulo;
ALTER TABLE configuracion_juegos RENAME COLUMN intro TO introduccion;
ALTER TABLE configuracion_juegos RENAME COLUMN filters TO filtros;

ALTER TABLE site_gaming_videos RENAME TO videos_juegos;
ALTER TABLE videos_juegos RENAME COLUMN site_id TO contenido_id;
ALTER TABLE videos_juegos RENAME COLUMN position TO orden;
ALTER TABLE videos_juegos RENAME COLUMN featured TO destacado;
ALTER TABLE videos_juegos RENAME COLUMN title TO titulo;
ALTER TABLE videos_juegos RENAME COLUMN category TO categoria;
ALTER TABLE videos_juegos RENAME COLUMN description TO descripcion;
ALTER TABLE videos_juegos RENAME COLUMN thumbnail TO miniatura;
ALTER TABLE videos_juegos RENAME COLUMN link TO enlace;
ALTER TABLE videos_juegos RENAME COLUMN platform TO plataforma;
ALTER TABLE videos_juegos RENAME COLUMN duration TO duracion;
ALTER TABLE videos_juegos RENAME COLUMN date_label TO fecha;
ALTER TABLE videos_juegos RENAME COLUMN author TO autor;
ALTER TABLE videos_juegos RENAME CONSTRAINT uk_site_gaming_videos_position TO uq_videos_juegos_orden;

ALTER TABLE site_calendar_settings RENAME TO configuracion_calendario;
ALTER TABLE configuracion_calendario RENAME COLUMN site_id TO contenido_id;
ALTER TABLE configuracion_calendario RENAME COLUMN title TO titulo;
ALTER TABLE configuracion_calendario RENAME COLUMN subtitle TO subtitulo;
ALTER TABLE configuracion_calendario RENAME COLUMN event_types TO tipos_evento;
ALTER TABLE configuracion_calendario RENAME COLUMN suggested TO sugerencias;

ALTER TABLE site_calendar_events RENAME TO eventos_calendario;
ALTER TABLE eventos_calendario RENAME COLUMN site_id TO contenido_id;
ALTER TABLE eventos_calendario RENAME COLUMN event_id TO evento_id;
ALTER TABLE eventos_calendario RENAME COLUMN position TO orden;
ALTER TABLE eventos_calendario RENAME COLUMN event_date TO fecha;
ALTER TABLE eventos_calendario RENAME COLUMN title TO titulo;
ALTER TABLE eventos_calendario RENAME COLUMN event_type TO tipo;
ALTER TABLE eventos_calendario RENAME COLUMN event_time TO hora;
ALTER TABLE eventos_calendario RENAME COLUMN place TO lugar;
ALTER TABLE eventos_calendario RENAME COLUMN description TO descripcion;
ALTER TABLE eventos_calendario RENAME COLUMN confirmed TO confirmados;
ALTER TABLE eventos_calendario RENAME CONSTRAINT uk_site_calendar_events_position TO uq_eventos_calendario_orden;

ALTER INDEX idx_site_members_name RENAME TO idx_miembros_nombre;
ALTER INDEX idx_site_awards_winner RENAME TO idx_premios_ganador;
ALTER INDEX idx_site_moments_date RENAME TO idx_momentos_fecha;
ALTER INDEX idx_site_quotes_author RENAME TO idx_frases_autor;
ALTER INDEX idx_site_gaming_videos_category RENAME TO idx_videos_juegos_categoria;
ALTER INDEX idx_site_calendar_events_date RENAME TO idx_eventos_calendario_fecha;

CREATE FUNCTION sincronizar_contenido_sitio() RETURNS trigger
LANGUAGE plpgsql
AS $$
DECLARE
    doc JSONB;
BEGIN
    doc := NEW.contenido_json::jsonb;

    DELETE FROM portada_sitio WHERE contenido_id = NEW.id;
    DELETE FROM miembros WHERE contenido_id = NEW.id;
    DELETE FROM premios WHERE contenido_id = NEW.id;
    DELETE FROM momentos WHERE contenido_id = NEW.id;
    DELETE FROM frases WHERE contenido_id = NEW.id;
    DELETE FROM configuracion_juegos WHERE contenido_id = NEW.id;
    DELETE FROM videos_juegos WHERE contenido_id = NEW.id;
    DELETE FROM configuracion_calendario WHERE contenido_id = NEW.id;
    DELETE FROM eventos_calendario WHERE contenido_id = NEW.id;

    INSERT INTO portada_sitio (
        contenido_id, etiqueta, titulo, subtitulo, bienvenida, boton_1,
        enlace_boton_1, boton_2, enlace_boton_2, estadisticas, imagen, cintillo
    ) VALUES (
        NEW.id,
        COALESCE(doc #>> '{hero,label}', ''),
        COALESCE(doc #>> '{hero,title}', ''),
        COALESCE(doc #>> '{hero,subtitle}', ''),
        COALESCE(doc #>> '{hero,welcome}', ''),
        COALESCE(doc #>> '{hero,button1}', ''),
        COALESCE(doc #>> '{hero,button1Link}', ''),
        COALESCE(doc #>> '{hero,button2}', ''),
        COALESCE(doc #>> '{hero,button2Link}', ''),
        COALESCE(doc #>> '{hero,stats}', ''),
        COALESCE(doc #>> '{hero,image}', ''),
        COALESCE(doc #>> '{hero,marquee}', '')
    );

    INSERT INTO miembros (
        contenido_id, miembro_id, orden, nombre, foto, apodo, carrera, estado,
        descripcion, mensaje, fecha_mensaje, cantidad_mensajes
    )
    SELECT NEW.id, item->>'id', ordinal::INTEGER,
        COALESCE(item->>'name', ''), COALESCE(item->>'photo', ''),
        COALESCE(item->>'nick', ''), COALESCE(item->>'career', ''),
        COALESCE(item->>'state', ''), COALESCE(item->>'description', ''),
        COALESCE(item->>'message', ''), COALESCE(item->>'messageDate', ''),
        COALESCE(item->>'count', '')
    FROM jsonb_array_elements(COALESCE(doc->'members', '[]'::jsonb))
        WITH ORDINALITY AS rows(item, ordinal);

    INSERT INTO premios (
        contenido_id, premio_id, orden, categoria, ganador, foto, descripcion, evidencia
    )
    SELECT NEW.id, item->>'id', ordinal::INTEGER,
        COALESCE(item->>'category', ''), COALESCE(item->>'winner', ''),
        COALESCE(item->>'photo', ''), COALESCE(item->>'description', ''),
        COALESCE(item->>'evidence', '')
    FROM jsonb_array_elements(COALESCE(doc->'awards', '[]'::jsonb))
        WITH ORDINALITY AS rows(item, ordinal);

    INSERT INTO momentos (
        contenido_id, momento_id, orden, fecha, titulo, contexto, citas, foto
    )
    SELECT NEW.id, item->>'id', ordinal::INTEGER,
        COALESCE(item->>'date', ''), COALESCE(item->>'title', ''),
        COALESCE(item->>'context', ''), COALESCE(item->>'quotes', ''),
        COALESCE(item->>'photo', '')
    FROM jsonb_array_elements(COALESCE(doc->'moments', '[]'::jsonb))
        WITH ORDINALITY AS rows(item, ordinal);

    INSERT INTO frases (
        contenido_id, frase_id, orden, frase, autor, fecha, contexto
    )
    SELECT NEW.id, item->>'id', ordinal::INTEGER,
        COALESCE(item->>'quote', ''), COALESCE(item->>'author', ''),
        COALESCE(item->>'date', ''), COALESCE(item->>'context', '')
    FROM jsonb_array_elements(COALESCE(doc->'quotes', '[]'::jsonb))
        WITH ORDINALITY AS rows(item, ordinal);

    INSERT INTO configuracion_juegos (contenido_id, titulo, subtitulo, introduccion, filtros)
    VALUES (
        NEW.id, COALESCE(doc #>> '{gaming,title}', ''),
        COALESCE(doc #>> '{gaming,subtitle}', ''),
        COALESCE(doc #>> '{gaming,intro}', ''),
        COALESCE(doc #> '{gaming,filters}', '[]'::jsonb)
    );

    INSERT INTO videos_juegos (
        contenido_id, video_id, orden, destacado, titulo, categoria, descripcion,
        miniatura, enlace, plataforma, duracion, fecha, autor
    )
    SELECT NEW.id, item->>'id', ordinal::INTEGER,
        COALESCE((item->>'featured')::BOOLEAN, FALSE),
        COALESCE(item->>'title', ''), COALESCE(item->>'category', ''),
        COALESCE(item->>'description', ''), COALESCE(item->>'thumbnail', ''),
        COALESCE(item->>'link', ''), COALESCE(item->>'platform', ''),
        COALESCE(item->>'duration', ''), COALESCE(item->>'date', ''),
        COALESCE(item->>'author', '')
    FROM jsonb_array_elements(COALESCE(doc #> '{gaming,videos}', '[]'::jsonb))
        WITH ORDINALITY AS rows(item, ordinal);

    INSERT INTO configuracion_calendario (
        contenido_id, titulo, subtitulo, tipos_evento, sugerencias
    )
    VALUES (
        NEW.id, COALESCE(doc #>> '{calendar,title}', ''),
        COALESCE(doc #>> '{calendar,subtitle}', ''),
        COALESCE(doc #> '{calendar,types}', '[]'::jsonb),
        COALESCE(doc #> '{calendar,suggested}', '[]'::jsonb)
    );

    INSERT INTO eventos_calendario (
        contenido_id, evento_id, orden, fecha, titulo, tipo, hora, lugar,
        descripcion, confirmados
    )
    SELECT NEW.id, item->>'id', ordinal::INTEGER,
        COALESCE(item->>'date', ''), COALESCE(item->>'title', ''),
        COALESCE(item->>'type', ''), COALESCE(item->>'time', ''),
        COALESCE(item->>'place', ''), COALESCE(item->>'description', ''),
        COALESCE(item->'confirmed', '[]'::jsonb)
    FROM jsonb_array_elements(COALESCE(doc #> '{calendar,events}', '[]'::jsonb))
        WITH ORDINALITY AS rows(item, ordinal);

    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_sincronizar_contenido
AFTER INSERT OR UPDATE OF contenido_json ON contenido_sitio
FOR EACH ROW
EXECUTE FUNCTION sincronizar_contenido_sitio();
