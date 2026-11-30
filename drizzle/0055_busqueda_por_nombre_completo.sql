-- Búsqueda por nombre: cada palabra escrita debe estar en el nombre completo, en cualquier orden.
CREATE OR REPLACE FUNCTION fn_nombre_coincide(
    p_paterno TEXT,
    p_materno TEXT,
    p_nombres TEXT,
    p_buscado TEXT
) RETURNS BOOLEAN
LANGUAGE sql IMMUTABLE AS $$
    SELECT COUNT(*) > 0
       AND bool_and(position(lower(palabra) IN lower(concat_ws(' ', p_paterno, p_materno, p_nombres))) > 0)
    FROM regexp_split_to_table(btrim(translate(p_buscado, ',', ' ')), '\s+') AS palabra
    WHERE palabra <> '';
$$;

--> statement-breakpoint
-- ============================================================================
-- Función: fn_consultar_docentes
-- Descripción: Consulta el padrón de docentes con metadatos de persona,
--              cargo vigente, cuenta de usuario, credencial de marcación,
--              filtros dinámicos y paginación por cursor.
-- Parámetro: p_params (JSONB) con:
--   - id: UUID string | null (consulta por ID específico de docente)
--   - personaId: UUID string | null
--   - codigo: string | null (búsqueda por código exacto)
--   - search: string | null (búsqueda en código, documento o nombres/apellidos)
--   - tipoContrato: string | null ('nombrado', 'contratado', 'practicante')
--   - estado: string | null ('activo', 'licencia', 'cesado')
--   - cursorPaterno: string | null
--   - cursorMaterno: string | null
--   - cursorNombres: string | null
--   - cursorId: UUID string | null
--   - limit: INT (default 10)
-- Retorno: JSONB con { data: [...], hasMore: boolean, nextCursorPaterno: string, ... }
-- ============================================================================

CREATE OR REPLACE FUNCTION fn_consultar_docentes(p_params JSONB)
RETURNS JSONB
LANGUAGE plpgsql
AS $$
DECLARE
    v_id              UUID;
    v_persona_id      UUID;
    v_codigo          TEXT;
    v_search          TEXT;
    v_pattern         TEXT;
    v_tipo_contrato   TEXT;
    v_estado          TEXT;
    v_cursor_paterno  TEXT;
    v_cursor_materno  TEXT;
    v_cursor_nombres  TEXT;
    v_cursor_id       UUID;
    v_limit           INT;
    v_has_more        BOOLEAN := FALSE;
    v_next_paterno    TEXT;
    v_next_materno    TEXT;
    v_next_nombres    TEXT;
    v_next_id         UUID;
    v_items           JSONB := '[]'::jsonb;
BEGIN
    v_id             := NULLIF(p_params->>'id', '')::UUID;
    v_persona_id     := NULLIF(p_params->>'personaId', '')::UUID;
    v_codigo         := NULLIF(TRIM(p_params->>'codigo'), '');
    v_search         := NULLIF(TRIM(p_params->>'search'), '');
    v_tipo_contrato  := NULLIF(TRIM(p_params->>'tipoContrato'), '');
    v_estado         := NULLIF(TRIM(p_params->>'estado'), '');
    v_limit          := COALESCE((p_params->>'limit')::INT, 10);

    IF v_search IS NOT NULL THEN
        v_pattern := '%' || v_search || '%';
    END IF;

    IF p_params ? 'cursorId' AND (p_params->>'cursorId') IS NOT NULL THEN
        v_cursor_paterno := COALESCE(p_params->>'cursorPaterno', '');
        v_cursor_materno := COALESCE(p_params->>'cursorMaterno', '');
        v_cursor_nombres := COALESCE(p_params->>'cursorNombres', '');
        v_cursor_id      := (p_params->>'cursorId')::UUID;
    END IF;

    WITH base_docentes AS (
        SELECT 
            d.id,
            d.codigo,
            d.persona_id,
            d.especialidad,
            d.titulo_profesional,
            d.tipo_contrato,
            d.jornada_horas,
            d.fecha_ingreso::TEXT AS fecha_ingreso,
            d.fecha_cese::TEXT AS fecha_cese,
            d.estado,
            d.firma_url,
            d.creado_en::TEXT AS creado_en,
            d.actualizado_en::TEXT AS actualizado_en,
            p.tipo_documento,
            p.numero_documento,
            p.nombres,
            p.apellido_paterno,
            p.apellido_materno,
            CASE 
                WHEN p.apellido_materno IS NOT NULL AND TRIM(p.apellido_materno) <> '' 
                THEN p.apellido_paterno || ' ' || p.apellido_materno || ', ' || p.nombres
                ELSE p.apellido_paterno || ', ' || p.nombres
            END AS nombre_completo,
            p.sexo,
            p.fecha_nacimiento::TEXT AS fecha_nacimiento,
            p.direccion,
            p.distrito,
            p.telefono,
            p.celular,
            p.correo,
            p.foto_url,
            p.creado_en::TEXT AS persona_creado_en,
            p.actualizado_en::TEXT AS persona_actualizado_en,
            EXISTS (
                SELECT 1 FROM estudiantes e 
                WHERE e.persona_id = p.id AND e.eliminado_en IS NULL
            ) AS es_estudiante,
            EXISTS (
                SELECT 1 FROM apoderados a 
                WHERE a.persona_id = p.id AND a.eliminado_en IS NULL
            ) AS es_apoderado,
            EXISTS (
                SELECT 1 FROM usuarios u 
                WHERE u.persona_id = p.id AND u.eliminado_en IS NULL
            ) AS tiene_usuario,
            (
                SELECT c.nombre 
                FROM persona_cargos pc
                INNER JOIN cargos c ON pc.cargo_id = c.id
                WHERE pc.persona_id = p.id AND pc.vigente = true
                LIMIT 1
            ) AS cargo_vigente,
            (
                SELECT jsonb_build_object(
                    'id', u.id,
                    'nombreUsuario', u.nombre_usuario,
                    'estado', u.estado
                )
                FROM usuarios u
                WHERE u.persona_id = p.id AND u.eliminado_en IS NULL
                LIMIT 1
            ) AS usuario_json,
            (
                SELECT jsonb_build_object(
                    'id', cr.id,
                    'codigo', cr.codigo,
                    'activa', cr.activa
                )
                FROM credenciales cr
                WHERE cr.persona_id = p.id AND cr.activa = true
                LIMIT 1
            ) AS credencial_json
        FROM docentes d
        INNER JOIN personas p ON d.persona_id = p.id
        WHERE d.eliminado_en IS NULL
          AND p.eliminado_en IS NULL
          AND (v_id IS NULL OR d.id = v_id)
          AND (v_persona_id IS NULL OR d.persona_id = v_persona_id)
          AND (v_codigo IS NULL OR d.codigo = v_codigo)
          AND (v_tipo_contrato IS NULL OR d.tipo_contrato = v_tipo_contrato)
          AND (v_estado IS NULL OR d.estado = v_estado)
          AND (
              v_pattern IS NULL 
              OR d.codigo ILIKE v_pattern
              OR p.numero_documento ILIKE v_pattern
              OR p.nombres ILIKE v_pattern
              OR p.apellido_paterno ILIKE v_pattern
              OR p.apellido_materno ILIKE v_pattern
              OR fn_nombre_coincide(p.apellido_paterno, p.apellido_materno, p.nombres, v_search)
          )
    ),
    filtradas AS (
        SELECT *
        FROM base_docentes bd
        WHERE (
            v_cursor_id IS NULL 
            OR (bd.apellido_paterno, COALESCE(bd.apellido_materno, ''), bd.nombres, bd.id) > 
               (v_cursor_paterno, v_cursor_materno, v_cursor_nombres, v_cursor_id)
        )
        ORDER BY bd.apellido_paterno ASC, COALESCE(bd.apellido_materno, '') ASC, bd.nombres ASC, bd.id ASC
        LIMIT (v_limit + 1)
    ),
    con_numero AS (
        SELECT *, ROW_NUMBER() OVER () AS rn FROM filtradas
    )
    SELECT 
        COUNT(*) > v_limit,
        COALESCE(
            jsonb_agg(
                jsonb_build_object(
                    'id', f.id,
                    'codigo', f.codigo,
                    'personaId', f.persona_id,
                    'especialidad', f.especialidad,
                    'tituloProfesional', f.titulo_profesional,
                    'tipoContrato', f.tipo_contrato,
                    'jornadaHoras', f.jornada_horas,
                    'fechaIngreso', f.fecha_ingreso,
                    'fechaCese', f.fecha_cese,
                    'estado', f.estado,
                    'firmaUrl', f.firma_url,
                    'cargoVigente', f.cargo_vigente,
                    'usuario', f.usuario_json,
                    'credencial', f.credencial_json,
                    'creadoEn', f.creado_en,
                    'actualizadoEn', f.actualizado_en,
                    'persona', jsonb_build_object(
                        'id', f.persona_id,
                        'tipoDocumento', f.tipo_documento,
                        'numeroDocumento', f.numero_documento,
                        'nombres', f.nombres,
                        'apellidoPaterno', f.apellido_paterno,
                        'apellidoMaterno', f.apellido_materno,
                        'nombreCompleto', f.nombre_completo,
                        'sexo', f.sexo,
                        'fechaNacimiento', f.fecha_nacimiento,
                        'direccion', f.direccion,
                        'distrito', f.distrito,
                        'telefono', f.telefono,
                        'celular', f.celular,
                        'correo', f.correo,
                        'fotoUrl', f.foto_url,
                        'esProvisional', false,
                        'fichas', jsonb_build_object(
                            'esDocente', true,
                            'esEstudiante', f.es_estudiante,
                            'esApoderado', f.es_apoderado,
                            'tieneUsuario', f.tiene_usuario
                        ),
                        'cargoVigente', f.cargo_vigente,
                        'creadoEn', f.persona_creado_en,
                        'actualizadoEn', f.persona_actualizado_en
                    )
                )
            ) FILTER (WHERE f.rn <= v_limit),
            '[]'::jsonb
        ),
        MAX(CASE WHEN f.rn = v_limit THEN f.apellido_paterno END),
        MAX(CASE WHEN f.rn = v_limit THEN COALESCE(f.apellido_materno, '') END),
        MAX(CASE WHEN f.rn = v_limit THEN f.nombres END),
        MAX(CASE WHEN f.rn = v_limit THEN f.id::text END)::uuid
    INTO v_has_more, v_items, v_next_paterno, v_next_materno, v_next_nombres, v_next_id
    FROM con_numero f;

    IF NOT v_has_more THEN
        v_next_paterno := NULL;
        v_next_materno := NULL;
        v_next_nombres := NULL;
        v_next_id      := NULL;
    END IF;

    RETURN jsonb_build_object(
        'data', v_items,
        'hasMore', v_has_more,
        'nextCursorPaterno', v_next_paterno,
        'nextCursorMaterno', v_next_materno,
        'nextCursorNombres', v_next_nombres,
        'nextCursorId', v_next_id,
        'limit', v_limit
    );
END;
$$;

--> statement-breakpoint
-- ============================================================================
-- Función: fn_consultar_estudiantes
-- Descripción: Consulta el padrón de estudiantes con metadatos de persona,
--              cargo vigente, cuenta de usuario, credencial de marcación,
--              filtros dinámicos y paginación por cursor.
-- Parámetro: p_params (JSONB) con:
--   - id: UUID string | null (consulta por ID específico de estudiante)
--   - personaId: UUID string | null
--   - codigo: string | null (búsqueda por código SIAGIE exacto)
--   - search: string | null (búsqueda en código SIAGIE, documento o nombres/apellidos)
--   - estado: string | null ('activo', 'retirado', 'trasladado', 'egresado')
--   - cursorPaterno: string | null
--   - cursorMaterno: string | null
--   - cursorNombres: string | null
--   - cursorId: UUID string | null
--   - limit: INT (default 10)
-- Retorno: JSONB con { data: [...], hasMore: boolean, nextCursorPaterno: string, ... }
-- ============================================================================

CREATE OR REPLACE FUNCTION fn_consultar_estudiantes(p_params JSONB)
RETURNS JSONB
LANGUAGE plpgsql
AS $$
DECLARE
    v_id              UUID;
    v_persona_id      UUID;
    v_codigo          TEXT;
    v_search          TEXT;
    v_pattern         TEXT;
    v_estado          TEXT;
    v_cursor_paterno  TEXT;
    v_cursor_materno  TEXT;
    v_cursor_nombres  TEXT;
    v_cursor_id       UUID;
    v_limit           INT;
    v_has_more        BOOLEAN := FALSE;
    v_next_paterno    TEXT;
    v_next_materno    TEXT;
    v_next_nombres    TEXT;
    v_next_id         UUID;
    v_items           JSONB := '[]'::jsonb;
BEGIN
    v_id             := NULLIF(p_params->>'id', '')::UUID;
    v_persona_id     := NULLIF(p_params->>'personaId', '')::UUID;
    v_codigo         := NULLIF(TRIM(p_params->>'codigo'), '');
    v_search         := NULLIF(TRIM(p_params->>'search'), '');
    v_estado         := NULLIF(TRIM(p_params->>'estado'), '');
    v_limit          := COALESCE((p_params->>'limit')::INT, 10);

    IF v_search IS NOT NULL THEN
        v_pattern := '%' || v_search || '%';
    END IF;

    IF p_params ? 'cursorId' AND (p_params->>'cursorId') IS NOT NULL THEN
        v_cursor_paterno := COALESCE(p_params->>'cursorPaterno', '');
        v_cursor_materno := COALESCE(p_params->>'cursorMaterno', '');
        v_cursor_nombres := COALESCE(p_params->>'cursorNombres', '');
        v_cursor_id      := (p_params->>'cursorId')::UUID;
    END IF;

    WITH base_estudiantes AS (
        SELECT 
            e.id,
            e.codigo,
            e.persona_id,
            e.fecha_ingreso::TEXT AS fecha_ingreso,
            e.lengua_materna,
            e.religion,
            e.tiene_discapacidad,
            e.detalle_discapacidad,
            e.grupo_sanguineo,
            e.alergias,
            e.condiciones_medicas,
            e.seguro_salud,
            e.estado,
            e.creado_en::TEXT AS creado_en,
            e.actualizado_en::TEXT AS actualizado_en,
            p.tipo_documento,
            p.numero_documento,
            p.nombres,
            p.apellido_paterno,
            p.apellido_materno,
            CASE 
                WHEN p.apellido_materno IS NOT NULL AND TRIM(p.apellido_materno) <> '' 
                THEN p.apellido_paterno || ' ' || p.apellido_materno || ', ' || p.nombres
                ELSE p.apellido_paterno || ', ' || p.nombres
            END AS nombre_completo,
            p.sexo,
            p.fecha_nacimiento::TEXT AS fecha_nacimiento,
            p.direccion,
            p.distrito,
            p.telefono,
            p.celular,
            p.correo,
            p.foto_url,
            p.creado_en::TEXT AS persona_creado_en,
            p.actualizado_en::TEXT AS persona_actualizado_en,
            EXISTS (
                SELECT 1 FROM docentes d 
                WHERE d.persona_id = p.id AND d.eliminado_en IS NULL
            ) AS es_docente,
            EXISTS (
                SELECT 1 FROM apoderados a 
                WHERE a.persona_id = p.id AND a.eliminado_en IS NULL
            ) AS es_apoderado,
            EXISTS (
                SELECT 1 FROM usuarios u 
                WHERE u.persona_id = p.id AND u.eliminado_en IS NULL
            ) AS tiene_usuario,
            (
                SELECT c.nombre 
                FROM persona_cargos pc
                INNER JOIN cargos c ON pc.cargo_id = c.id
                WHERE pc.persona_id = p.id AND pc.vigente = true
                LIMIT 1
            ) AS cargo_vigente,
            (
                SELECT jsonb_build_object(
                    'id', u.id,
                    'nombreUsuario', u.nombre_usuario,
                    'estado', u.estado
                )
                FROM usuarios u
                WHERE u.persona_id = p.id AND u.eliminado_en IS NULL
                LIMIT 1
            ) AS usuario_json,
            (
                SELECT jsonb_build_object(
                    'id', cr.id,
                    'codigo', cr.codigo,
                    'activa', cr.activa
                )
                FROM credenciales cr
                WHERE cr.persona_id = p.id AND cr.activa = true
                LIMIT 1
            ) AS credencial_json
        FROM estudiantes e
        INNER JOIN personas p ON e.persona_id = p.id
        WHERE e.eliminado_en IS NULL
          AND p.eliminado_en IS NULL
          AND (v_id IS NULL OR e.id = v_id)
          AND (v_persona_id IS NULL OR e.persona_id = v_persona_id)
          AND (v_codigo IS NULL OR e.codigo = v_codigo)
          AND (v_estado IS NULL OR e.estado = v_estado)
          AND (
              v_pattern IS NULL 
              OR e.codigo ILIKE v_pattern
              OR p.numero_documento ILIKE v_pattern
              OR p.nombres ILIKE v_pattern
              OR p.apellido_paterno ILIKE v_pattern
              OR p.apellido_materno ILIKE v_pattern
              OR fn_nombre_coincide(p.apellido_paterno, p.apellido_materno, p.nombres, v_search)
          )
    ),
    filtradas AS (
        SELECT *
        FROM base_estudiantes be
        WHERE (
            v_cursor_id IS NULL 
            OR (be.apellido_paterno, COALESCE(be.apellido_materno, ''), be.nombres, be.id) > 
               (v_cursor_paterno, v_cursor_materno, v_cursor_nombres, v_cursor_id)
        )
        ORDER BY be.apellido_paterno ASC, COALESCE(be.apellido_materno, '') ASC, be.nombres ASC, be.id ASC
        LIMIT (v_limit + 1)
    ),
    con_numero AS (
        SELECT *, ROW_NUMBER() OVER () AS rn FROM filtradas
    )
    SELECT 
        COUNT(*) > v_limit,
        COALESCE(
            jsonb_agg(
                jsonb_build_object(
                    'id', f.id,
                    'codigo', f.codigo,
                    'personaId', f.persona_id,
                    'fechaIngreso', f.fecha_ingreso,
                    'lenguaMaterna', f.lengua_materna,
                    'religion', f.religion,
                    'tieneDiscapacidad', f.tiene_discapacidad,
                    'detalleDiscapacidad', f.detalle_discapacidad,
                    'grupoSanguineo', f.grupo_sanguineo,
                    'alergias', f.alergias,
                    'condicionesMedicas', f.condiciones_medicas,
                    'seguroSalud', f.seguro_salud,
                    'estado', f.estado,
                    'cargoVigente', f.cargo_vigente,
                    'usuario', f.usuario_json,
                    'credencial', f.credencial_json,
                    'creadoEn', f.creado_en,
                    'actualizadoEn', f.actualizado_en,
                    'persona', jsonb_build_object(
                        'id', f.persona_id,
                        'tipoDocumento', f.tipo_documento,
                        'numeroDocumento', f.numero_documento,
                        'nombres', f.nombres,
                        'apellidoPaterno', f.apellido_paterno,
                        'apellidoMaterno', f.apellido_materno,
                        'nombreCompleto', f.nombre_completo,
                        'sexo', f.sexo,
                        'fechaNacimiento', f.fecha_nacimiento,
                        'direccion', f.direccion,
                        'distrito', f.distrito,
                        'telefono', f.telefono,
                        'celular', f.celular,
                        'correo', f.correo,
                        'fotoUrl', f.foto_url,
                        'esProvisional', false,
                        'fichas', jsonb_build_object(
                            'esDocente', f.es_docente,
                            'esEstudiante', true,
                            'esApoderado', f.es_apoderado,
                            'tieneUsuario', f.tiene_usuario
                        ),
                        'cargoVigente', f.cargo_vigente,
                        'creadoEn', f.persona_creado_en,
                        'actualizadoEn', f.persona_actualizado_en
                    )
                )
            ) FILTER (WHERE f.rn <= v_limit),
            '[]'::jsonb
        ),
        MAX(CASE WHEN f.rn = v_limit THEN f.apellido_paterno END),
        MAX(CASE WHEN f.rn = v_limit THEN COALESCE(f.apellido_materno, '') END),
        MAX(CASE WHEN f.rn = v_limit THEN f.nombres END),
        MAX(CASE WHEN f.rn = v_limit THEN f.id::text END)::uuid
    INTO v_has_more, v_items, v_next_paterno, v_next_materno, v_next_nombres, v_next_id
    FROM con_numero f;

    IF NOT v_has_more THEN
        v_next_paterno := NULL;
        v_next_materno := NULL;
        v_next_nombres := NULL;
        v_next_id      := NULL;
    END IF;

    RETURN jsonb_build_object(
        'data', v_items,
        'hasMore', v_has_more,
        'nextCursorPaterno', v_next_paterno,
        'nextCursorMaterno', v_next_materno,
        'nextCursorNombres', v_next_nombres,
        'nextCursorId', v_next_id,
        'limit', v_limit
    );
END;
$$;

--> statement-breakpoint
-- ============================================================================
-- Función: fn_consultar_apoderados
-- Descripción: Consulta el padrón de apoderados con datos de persona,
--              estudiantes a cargo, cargo vigente, cuenta de usuario,
--              filtros dinámicos y paginación por cursor alfabético.
-- Parámetro: p_params (JSONB) con:
--   - id: UUID string | null (consulta por ID específico de apoderado)
--   - personaId: UUID string | null
--   - estudianteId: UUID string | null (filtra apoderados de un estudiante)
--   - search: string | null (búsqueda en documento, nombres, apellidos o teléfono)
--   - gradoInstruccion: string | null
--   - cursorPaterno: string | null
--   - cursorMaterno: string | null
--   - cursorNombres: string | null
--   - cursorId: UUID string | null
--   - limit: INT (default 10)
-- Retorno: JSONB con { data: [...], hasMore: boolean, nextCursorPaterno: string, ... }
-- ============================================================================

CREATE OR REPLACE FUNCTION fn_consultar_apoderados(p_params JSONB)
RETURNS JSONB
LANGUAGE plpgsql
AS $$
DECLARE
    v_id                 UUID;
    v_persona_id         UUID;
    v_estudiante_id      UUID;
    v_search             TEXT;
    v_pattern            TEXT;
    v_grado_instruccion  TEXT;
    v_cursor_paterno     TEXT;
    v_cursor_materno     TEXT;
    v_cursor_nombres     TEXT;
    v_cursor_id          UUID;
    v_limit              INT;
    v_has_more           BOOLEAN := FALSE;
    v_next_paterno       TEXT;
    v_next_materno       TEXT;
    v_next_nombres       TEXT;
    v_next_id            UUID;
    v_items              JSONB := '[]'::jsonb;
BEGIN
    v_id                := NULLIF(p_params->>'id', '')::UUID;
    v_persona_id        := NULLIF(p_params->>'personaId', '')::UUID;
    v_estudiante_id     := NULLIF(p_params->>'estudianteId', '')::UUID;
    v_search            := NULLIF(TRIM(p_params->>'search'), '');
    v_grado_instruccion := NULLIF(TRIM(p_params->>'gradoInstruccion'), '');
    v_limit             := COALESCE((p_params->>'limit')::INT, 10);

    IF v_search IS NOT NULL THEN
        v_pattern := '%' || v_search || '%';
    END IF;

    IF p_params ? 'cursorId' AND (p_params->>'cursorId') IS NOT NULL THEN
        v_cursor_paterno := COALESCE(p_params->>'cursorPaterno', '');
        v_cursor_materno := COALESCE(p_params->>'cursorMaterno', '');
        v_cursor_nombres := COALESCE(p_params->>'cursorNombres', '');
        v_cursor_id      := (p_params->>'cursorId')::UUID;
    END IF;

    WITH base_apoderados AS (
        SELECT
            a.id,
            a.persona_id,
            a.ocupacion,
            a.centro_laboral,
            a.telefono_laboral,
            a.grado_instruccion,
            a.creado_en,
            a.actualizado_en,
            p.tipo_documento,
            p.numero_documento,
            p.nombres,
            p.apellido_paterno,
            p.apellido_materno,
            TRIM(CONCAT(p.apellido_paterno, ' ', COALESCE(p.apellido_materno, ''), ', ', p.nombres)) AS nombre_completo,
            p.sexo,
            p.fecha_nacimiento,
            p.direccion,
            p.distrito,
            p.telefono,
            p.celular,
            p.correo,
            p.foto_url,
            p.creado_en AS persona_creado_en,
            p.actualizado_en AS persona_actualizado_en,
            EXISTS(SELECT 1 FROM docentes d WHERE d.persona_id = p.id AND d.eliminado_en IS NULL) AS es_docente,
            EXISTS(SELECT 1 FROM estudiantes e WHERE e.persona_id = p.id AND e.eliminado_en IS NULL) AS es_estudiante,
            EXISTS(SELECT 1 FROM usuarios u WHERE u.persona_id = p.id AND u.eliminado_en IS NULL) AS tiene_usuario,
            (
                SELECT c.nombre
                FROM persona_cargos pc
                INNER JOIN cargos c ON c.id = pc.cargo_id
                WHERE pc.persona_id = p.id AND pc.vigente = TRUE
                ORDER BY pc.creado_en DESC
                LIMIT 1
            ) AS cargo_vigente,
            (
                SELECT jsonb_build_object(
                    'id', u.id,
                    'nombreUsuario', u.nombre_usuario,
                    'estado', u.estado
                )
                FROM usuarios u
                WHERE u.persona_id = p.id AND u.eliminado_en IS NULL
                LIMIT 1
            ) AS usuario_json,
            COALESCE(
                (
                    SELECT jsonb_agg(
                        jsonb_build_object(
                            'estudianteId', ea.estudiante_id,
                            'codigoSiagie', est.codigo,
                            'nombreCompleto', TRIM(CONCAT(pest.apellido_paterno, ' ', COALESCE(pest.apellido_materno, ''), ', ', pest.nombres)),
                            'parentesco', ea.parentesco,
                            'esPrincipal', ea.es_principal,
                            'viveConEstudiante', ea.vive_con_estudiante,
                            'autorizadoRecoger', ea.autorizado_recoger,
                            'contactoEmergencia', ea.contacto_emergencia
                        )
                        ORDER BY ea.es_principal DESC, pest.apellido_paterno ASC
                    )
                    FROM estudiante_apoderados ea
                    INNER JOIN estudiantes est ON est.id = ea.estudiante_id AND est.eliminado_en IS NULL
                    INNER JOIN personas pest ON pest.id = est.persona_id AND pest.eliminado_en IS NULL
                    WHERE ea.apoderado_id = a.id
                ),
                '[]'::jsonb
            ) AS estudiantes_json
        FROM apoderados a
        INNER JOIN personas p ON p.id = a.persona_id AND p.eliminado_en IS NULL
        WHERE a.eliminado_en IS NULL
          AND (v_id IS NULL OR a.id = v_id)
          AND (v_persona_id IS NULL OR a.persona_id = v_persona_id)
          AND (v_grado_instruccion IS NULL OR a.grado_instruccion = v_grado_instruccion)
          AND (
              v_estudiante_id IS NULL OR EXISTS (
                  SELECT 1 FROM estudiante_apoderados ea2 
                  WHERE ea2.apoderado_id = a.id AND ea2.estudiante_id = v_estudiante_id
              )
          )
          AND (
              v_pattern IS NULL 
              OR p.numero_documento ILIKE v_pattern
              OR p.nombres ILIKE v_pattern
              OR p.apellido_paterno ILIKE v_pattern
              OR p.apellido_materno ILIKE v_pattern
              OR fn_nombre_coincide(p.apellido_paterno, p.apellido_materno, p.nombres, v_search)
              OR p.celular ILIKE v_pattern
              OR a.ocupacion ILIKE v_pattern
          )
    ),
    filtradas AS (
        SELECT *
        FROM base_apoderados ba
        WHERE (
            v_cursor_id IS NULL 
            OR (ba.apellido_paterno, COALESCE(ba.apellido_materno, ''), ba.nombres, ba.id) > 
               (v_cursor_paterno, v_cursor_materno, v_cursor_nombres, v_cursor_id)
        )
        ORDER BY ba.apellido_paterno ASC, COALESCE(ba.apellido_materno, '') ASC, ba.nombres ASC, ba.id ASC
        LIMIT (v_limit + 1)
    ),
    con_numero AS (
        SELECT *, ROW_NUMBER() OVER () AS rn FROM filtradas
    )
    SELECT 
        COUNT(*) > v_limit,
        COALESCE(
            jsonb_agg(
                jsonb_build_object(
                    'id', f.id,
                    'personaId', f.persona_id,
                    'ocupacion', f.ocupacion,
                    'centroLaboral', f.centro_laboral,
                    'telefonoLaboral', f.telefono_laboral,
                    'gradoInstruccion', f.grado_instruccion,
                    'cargoVigente', f.cargo_vigente,
                    'usuario', f.usuario_json,
                    'estudiantes', f.estudiantes_json,
                    'creadoEn', f.creado_en,
                    'actualizadoEn', f.actualizado_en,
                    'persona', jsonb_build_object(
                        'id', f.persona_id,
                        'tipoDocumento', f.tipo_documento,
                        'numeroDocumento', f.numero_documento,
                        'nombres', f.nombres,
                        'apellidoPaterno', f.apellido_paterno,
                        'apellidoMaterno', f.apellido_materno,
                        'nombreCompleto', f.nombre_completo,
                        'sexo', f.sexo,
                        'fechaNacimiento', f.fecha_nacimiento,
                        'direccion', f.direccion,
                        'distrito', f.distrito,
                        'telefono', f.telefono,
                        'celular', f.celular,
                        'correo', f.correo,
                        'fotoUrl', f.foto_url,
                        'esProvisional', false,
                        'fichas', jsonb_build_object(
                            'esDocente', f.es_docente,
                            'esEstudiante', f.es_estudiante,
                            'esApoderado', true,
                            'tieneUsuario', f.tiene_usuario
                        ),
                        'cargoVigente', f.cargo_vigente,
                        'creadoEn', f.persona_creado_en,
                        'actualizadoEn', f.persona_actualizado_en
                    )
                )
            ) FILTER (WHERE f.rn <= v_limit),
            '[]'::jsonb
        ),
        MAX(CASE WHEN f.rn = v_limit THEN f.apellido_paterno END),
        MAX(CASE WHEN f.rn = v_limit THEN COALESCE(f.apellido_materno, '') END),
        MAX(CASE WHEN f.rn = v_limit THEN f.nombres END),
        MAX(CASE WHEN f.rn = v_limit THEN f.id::text END)::uuid
    INTO v_has_more, v_items, v_next_paterno, v_next_materno, v_next_nombres, v_next_id
    FROM con_numero f;

    IF NOT v_has_more THEN
        v_next_paterno := NULL;
        v_next_materno := NULL;
        v_next_nombres := NULL;
        v_next_id      := NULL;
    END IF;

    RETURN jsonb_build_object(
        'data', v_items,
        'hasMore', v_has_more,
        'nextCursorPaterno', v_next_paterno,
        'nextCursorMaterno', v_next_materno,
        'nextCursorNombres', v_next_nombres,
        'nextCursorId', v_next_id,
        'limit', v_limit
    );
END;
$$;

--> statement-breakpoint
-- ============================================================================
-- Función: fn_consultar_personas
-- Descripción: Consulta padrón único de personas con metadatos de fichas activas
--              (docente, estudiante, apoderado, usuario) y cargo vigente,
--              filtros dinámicos y paginación por cursor ordenada por apellidos.
-- Parámetro: p_params (JSONB) con:
--   - id: UUID string | null (consulta por ID específico)
--   - search: string | null (búsqueda en numero_documento o nombres/apellidos)
--   - tipoDocumento: string | null
--   - numeroDocumento: string | null
--   - esProvisional: boolean | null
--   - cursorPaterno: string | null
--   - cursorMaterno: string | null
--   - cursorNombres: string | null
--   - cursorId: UUID string | null
--   - limit: INT (default 10)
-- Retorno: JSONB con { data: [...], hasMore: boolean, nextCursorPaterno: string, ... }
-- ============================================================================

CREATE OR REPLACE FUNCTION fn_consultar_personas(p_params JSONB)
RETURNS JSONB
LANGUAGE plpgsql
AS $$
DECLARE
    v_id              UUID;
    v_search          TEXT;
    v_pattern         TEXT;
    v_tipo_doc        TEXT;
    v_numero_doc      TEXT;
    v_es_provisional  BOOLEAN;
    v_cursor_paterno  TEXT;
    v_cursor_materno  TEXT;
    v_cursor_nombres  TEXT;
    v_cursor_id       UUID;
    v_limit           INT;
    v_has_more        BOOLEAN := FALSE;
    v_next_paterno    TEXT;
    v_next_materno    TEXT;
    v_next_nombres    TEXT;
    v_next_id         UUID;
    v_items           JSONB := '[]'::jsonb;
BEGIN
    v_id             := NULLIF(p_params->>'id', '')::UUID;
    v_search         := NULLIF(TRIM(p_params->>'search'), '');
    v_tipo_doc       := NULLIF(TRIM(p_params->>'tipoDocumento'), '');
    v_numero_doc     := NULLIF(TRIM(p_params->>'numeroDocumento'), '');
    v_es_provisional := (p_params->>'esProvisional')::BOOLEAN;
    v_limit          := COALESCE((p_params->>'limit')::INT, 10);

    IF v_search IS NOT NULL THEN
        v_pattern := '%' || v_search || '%';
    END IF;

    IF p_params ? 'cursorId' AND (p_params->>'cursorId') IS NOT NULL THEN
        v_cursor_paterno := COALESCE(p_params->>'cursorPaterno', '');
        v_cursor_materno := COALESCE(p_params->>'cursorMaterno', '');
        v_cursor_nombres := COALESCE(p_params->>'cursorNombres', '');
        v_cursor_id      := (p_params->>'cursorId')::UUID;
    END IF;

    WITH base_personas AS (
        SELECT 
            p.id,
            p.tipo_documento,
            p.numero_documento,
            p.nombres,
            p.apellido_paterno,
            p.apellido_materno,
            CASE 
                WHEN p.apellido_materno IS NOT NULL AND TRIM(p.apellido_materno) <> '' 
                THEN p.apellido_paterno || ' ' || p.apellido_materno || ', ' || p.nombres
                ELSE p.apellido_paterno || ', ' || p.nombres
            END AS nombre_completo,
            p.sexo,
            p.fecha_nacimiento::TEXT AS fecha_nacimiento,
            p.direccion,
            p.distrito,
            p.telefono,
            p.celular,
            p.correo,
            p.foto_url,
            p.creado_en::TEXT AS creado_en,
            p.actualizado_en::TEXT AS actualizado_en,
            EXISTS (
                SELECT 1 FROM docentes d 
                WHERE d.persona_id = p.id AND d.eliminado_en IS NULL
            ) AS es_docente,
            EXISTS (
                SELECT 1 FROM estudiantes e 
                WHERE e.persona_id = p.id AND e.eliminado_en IS NULL
            ) AS es_estudiante,
            (
                SELECT d.id FROM docentes d
                WHERE d.persona_id = p.id AND d.eliminado_en IS NULL
                LIMIT 1
            ) AS docente_id,
            (
                SELECT e.id FROM estudiantes e
                WHERE e.persona_id = p.id AND e.eliminado_en IS NULL
                LIMIT 1
            ) AS estudiante_id,
            (
                SELECT d.estado FROM docentes d
                WHERE d.persona_id = p.id AND d.eliminado_en IS NULL
                LIMIT 1
            ) AS estado_docente,
            (
                SELECT e.estado FROM estudiantes e
                WHERE e.persona_id = p.id AND e.eliminado_en IS NULL
                LIMIT 1
            ) AS estado_estudiante,
            EXISTS (
                SELECT 1 FROM apoderados a 
                WHERE a.persona_id = p.id AND a.eliminado_en IS NULL
            ) AS es_apoderado,
            EXISTS (
                SELECT 1 FROM usuarios u 
                WHERE u.persona_id = p.id AND u.eliminado_en IS NULL
            ) AS tiene_usuario,
            (
                SELECT c.nombre 
                FROM persona_cargos pc
                INNER JOIN cargos c ON pc.cargo_id = c.id
                WHERE pc.persona_id = p.id AND pc.vigente = true
                LIMIT 1
            ) AS cargo_vigente
        FROM personas p
        WHERE p.eliminado_en IS NULL
          AND (v_id IS NULL OR p.id = v_id)
          AND (v_tipo_doc IS NULL OR p.tipo_documento = v_tipo_doc)
          AND (v_numero_doc IS NULL OR p.numero_documento = v_numero_doc)
          AND (
              v_pattern IS NULL 
              OR p.numero_documento ILIKE v_pattern
              OR p.nombres ILIKE v_pattern
              OR p.apellido_paterno ILIKE v_pattern
              OR p.apellido_materno ILIKE v_pattern
              OR fn_nombre_coincide(p.apellido_paterno, p.apellido_materno, p.nombres, v_search)
          )
    ),
    con_provisional AS (
        SELECT 
            bp.*,
            NOT (bp.es_docente OR bp.es_estudiante OR bp.es_apoderado OR bp.tiene_usuario) AS es_provisional
        FROM base_personas bp
    ),
    filtradas AS (
        SELECT *
        FROM con_provisional cp
        WHERE (v_es_provisional IS NULL OR cp.es_provisional = v_es_provisional)
          AND (
              v_cursor_id IS NULL 
              OR (cp.apellido_paterno, COALESCE(cp.apellido_materno, ''), cp.nombres, cp.id) > 
                 (v_cursor_paterno, v_cursor_materno, v_cursor_nombres, v_cursor_id)
          )
        ORDER BY cp.apellido_paterno ASC, COALESCE(cp.apellido_materno, '') ASC, cp.nombres ASC, cp.id ASC
        LIMIT (v_limit + 1)
    ),
    con_numero AS (
        SELECT *, ROW_NUMBER() OVER () AS rn FROM filtradas
    )
    SELECT 
        COUNT(*) > v_limit,
        COALESCE(
            jsonb_agg(
                jsonb_build_object(
                    'id', f.id,
                    'tipoDocumento', f.tipo_documento,
                    'numeroDocumento', f.numero_documento,
                    'nombres', f.nombres,
                    'apellidoPaterno', f.apellido_paterno,
                    'apellidoMaterno', f.apellido_materno,
                    'nombreCompleto', f.nombre_completo,
                    'sexo', f.sexo,
                    'fechaNacimiento', f.fecha_nacimiento,
                    'direccion', f.direccion,
                    'distrito', f.distrito,
                    'telefono', f.telefono,
                    'celular', f.celular,
                    'correo', f.correo,
                    'fotoUrl', f.foto_url,
                    'esProvisional', f.es_provisional,
                    'fichas', jsonb_build_object(
                        'esDocente', f.es_docente,
                        'esEstudiante', f.es_estudiante,
                        'docenteId', f.docente_id,
                        'estudianteId', f.estudiante_id,
                        'estadoDocente', f.estado_docente,
                        'estadoEstudiante', f.estado_estudiante,
                        'esApoderado', f.es_apoderado,
                        'tieneUsuario', f.tiene_usuario
                    ),
                    'cargoVigente', f.cargo_vigente,
                    'creadoEn', f.creado_en,
                    'actualizadoEn', f.actualizado_en
                )
            ) FILTER (WHERE f.rn <= v_limit),
            '[]'::jsonb
        ),
        MAX(CASE WHEN f.rn = v_limit THEN f.apellido_paterno END),
        MAX(CASE WHEN f.rn = v_limit THEN COALESCE(f.apellido_materno, '') END),
        MAX(CASE WHEN f.rn = v_limit THEN f.nombres END),
        MAX(CASE WHEN f.rn = v_limit THEN f.id::text END)::uuid
    INTO v_has_more, v_items, v_next_paterno, v_next_materno, v_next_nombres, v_next_id
    FROM con_numero f;

    IF NOT v_has_more THEN
        v_next_paterno := NULL;
        v_next_materno := NULL;
        v_next_nombres := NULL;
        v_next_id      := NULL;
    END IF;

    RETURN jsonb_build_object(
        'data', v_items,
        'hasMore', v_has_more,
        'nextCursorPaterno', v_next_paterno,
        'nextCursorMaterno', v_next_materno,
        'nextCursorNombres', v_next_nombres,
        'nextCursorId', v_next_id,
        'limit', v_limit
    );
END;
$$;

--> statement-breakpoint
-- ============================================================================
-- Función: fn_consultar_usuarios
-- Descripción: Consulta cuentas de usuarios con padrón de personas y roles,
--              filtros dinámicos y paginación por cursor ordenada por apellidos.
-- Parámetro: p_params (JSONB) con:
--   - rolId: UUID string | null
--   - estado: string | null ('activo' | 'bloqueado' | 'inactivo')
--   - search: string | null (búsqueda en nombreUsuario o nombres/apellidos)
--   - cursorPaterno: string | null
--   - cursorMaterno: string | null
--   - cursorNombres: string | null
--   - cursorId: UUID string | null
--   - limit: INT (default 10)
-- Retorno: JSONB con { data: [...], hasMore: boolean, nextCursorPaterno: string, ... }
-- ============================================================================

CREATE OR REPLACE FUNCTION fn_consultar_usuarios(p_params JSONB)
RETURNS JSONB
LANGUAGE plpgsql
AS $$
DECLARE
    v_rol_id          UUID;
    v_estado          TEXT;
    v_search          TEXT;
    v_pattern         TEXT;
    v_cursor_paterno  TEXT;
    v_cursor_materno  TEXT;
    v_cursor_nombres  TEXT;
    v_cursor_id       UUID;
    v_limit           INT;
    v_has_more        BOOLEAN := FALSE;
    v_next_paterno    TEXT;
    v_next_materno    TEXT;
    v_next_nombres    TEXT;
    v_next_id         UUID;
    v_items           JSONB := '[]'::jsonb;
BEGIN
    v_rol_id   := NULLIF(p_params->>'rolId', '')::UUID;
    v_estado   := NULLIF(TRIM(p_params->>'estado'), '');
    v_search   := NULLIF(TRIM(p_params->>'search'), '');
    v_limit    := COALESCE((p_params->>'limit')::INT, 10);

    IF v_search IS NOT NULL THEN
        v_pattern := '%' || v_search || '%';
    END IF;

    IF p_params ? 'cursorId' AND (p_params->>'cursorId') IS NOT NULL THEN
        v_cursor_paterno := COALESCE(p_params->>'cursorPaterno', '');
        v_cursor_materno := COALESCE(p_params->>'cursorMaterno', '');
        v_cursor_nombres := COALESCE(p_params->>'cursorNombres', '');
        v_cursor_id      := (p_params->>'cursorId')::UUID;
    END IF;

    WITH filas AS (
        SELECT 
            u.id AS usuario_id,
            u.nombre_usuario,
            u.estado,
            u.debe_cambiar_contrasena,
            u.intentos_fallidos,
            u.ultimo_acceso,
            u.creado_en,
            u.actualizado_en,
            p.id AS persona_id,
            p.tipo_documento,
            p.numero_documento,
            p.nombres,
            p.apellido_paterno,
            p.apellido_materno,
            p.correo,
            p.foto_url,
            r.id AS rol_id,
            r.nombre AS rol_nombre,
            r.es_sistema AS rol_es_sistema
        FROM usuarios u
        INNER JOIN personas p ON u.persona_id = p.id
        INNER JOIN roles r ON u.rol_id = r.id
        WHERE u.eliminado_en IS NULL
          AND (v_rol_id IS NULL OR u.rol_id = v_rol_id)
          AND (v_estado IS NULL OR u.estado = v_estado)
          AND (
              v_pattern IS NULL 
              OR u.nombre_usuario ILIKE v_pattern
              OR p.nombres ILIKE v_pattern
              OR p.apellido_paterno ILIKE v_pattern
              OR p.apellido_materno ILIKE v_pattern
              OR fn_nombre_coincide(p.apellido_paterno, p.apellido_materno, p.nombres, v_search)
          )
          AND (
              v_cursor_id IS NULL 
              OR (p.apellido_paterno, p.apellido_materno, p.nombres, u.id) > 
                 (v_cursor_paterno, v_cursor_materno, v_cursor_nombres, v_cursor_id)
          )
        ORDER BY p.apellido_paterno ASC, p.apellido_materno ASC, p.nombres ASC, u.id ASC
        LIMIT (v_limit + 1)
    ),
    con_numero AS (
        SELECT *, ROW_NUMBER() OVER () AS rn FROM filas
    )
    SELECT 
        COUNT(*) > v_limit,
        COALESCE(
            jsonb_agg(
                jsonb_build_object(
                    'id', usuario_id,
                    'nombreUsuario', nombre_usuario,
                    'estado', estado,
                    'debeCambiarContrasena', debe_cambiar_contrasena,
                    'intentosFallidos', intentos_fallidos,
                    'ultimoAcceso', to_char(ultimo_acceso, 'YYYY-MM-DD"T"HH24:MI:SS"Z"'),
                    'creadoEn', to_char(creado_en, 'YYYY-MM-DD"T"HH24:MI:SS"Z"'),
                    'actualizadoEn', to_char(actualizado_en, 'YYYY-MM-DD"T"HH24:MI:SS"Z"'),
                    'persona', jsonb_build_object(
                        'id', persona_id,
                        'tipoDocumento', tipo_documento,
                        'numeroDocumento', numero_documento,
                        'nombres', nombres,
                        'apellidoPaterno', apellido_paterno,
                        'apellidoMaterno', apellido_materno,
                        'correo', correo,
                        'fotoUrl', foto_url
                    ),
                    'rol', jsonb_build_object(
                        'id', rol_id,
                        'nombre', rol_nombre,
                        'esSistema', rol_es_sistema
                    )
                )
            ) FILTER (WHERE rn <= v_limit),
            '[]'::jsonb
        ),
        MAX(CASE WHEN rn = v_limit THEN apellido_paterno END),
        MAX(CASE WHEN rn = v_limit THEN apellido_materno END),
        MAX(CASE WHEN rn = v_limit THEN nombres END),
        MAX(CASE WHEN rn = v_limit THEN usuario_id::text END)::UUID
    INTO v_has_more, v_items, v_next_paterno, v_next_materno, v_next_nombres, v_next_id
    FROM con_numero;

    RETURN jsonb_build_object(
        'data', v_items,
        'hasMore', COALESCE(v_has_more, FALSE),
        'nextCursorPaterno', CASE WHEN v_has_more THEN v_next_paterno ELSE NULL END,
        'nextCursorMaterno', CASE WHEN v_has_more THEN v_next_materno ELSE NULL END,
        'nextCursorNombres', CASE WHEN v_has_more THEN v_next_nombres ELSE NULL END,
        'nextCursorId', CASE WHEN v_has_more THEN v_next_id ELSE NULL END
    );
END;
$$;

--> statement-breakpoint
-- ============================================================================
-- Función: fn_consultar_matriculas
-- Descripción: Consulta matrículas con datos completos de estudiante, persona,
--              grado, sección y año lectivo, con filtros dinámicos y
--              paginación eficiente basada en cursor (creado_en, id).
-- Parámetro: p_params (JSONB) con:
--   - id: UUID | null (consulta por ID específico)
--   - anioAcademicoId: UUID | null
--   - gradoId: UUID | null
--   - seccionId: UUID | null
--   - tipo: TEXT | null ('nuevo', 'continuador', 'traslado')
--   - estado: TEXT | null ('matriculado', 'retirado', 'trasladado', 'culminado')
--   - search: TEXT | null (búsqueda en código, DNI o nombres/apellidos)
--   - cursorCreadoEn: TEXT | null (ISO timestamp string)
--   - cursorId: UUID | null
--   - limit: INT (default 20, max 100)
-- Retorno: JSONB con { data: [...], hasMore: boolean, nextCursorCreadoEn: text, nextCursorId: uuid }
-- ============================================================================

CREATE OR REPLACE FUNCTION fn_consultar_matriculas(p_params JSONB)
RETURNS JSONB
LANGUAGE plpgsql
AS $$
DECLARE
    v_id               UUID;
    v_anio_id          UUID;
    v_grado_id         UUID;
    v_seccion_id       UUID;
    v_tipo             TEXT;
    v_estado           TEXT;
    v_search           TEXT;
    v_pattern          TEXT;
    v_cursor_creado_en TIMESTAMPTZ;
    v_cursor_id        UUID;
    v_limit            INT;
    v_has_more         BOOLEAN := FALSE;
    v_next_creado_en   TEXT;
    v_next_id          UUID;
    v_items            JSONB := '[]'::jsonb;
BEGIN
    v_id             := NULLIF(p_params->>'id', '')::UUID;
    v_anio_id        := NULLIF(p_params->>'anioAcademicoId', '')::UUID;
    v_grado_id       := NULLIF(p_params->>'gradoId', '')::UUID;
    v_seccion_id     := NULLIF(p_params->>'seccionId', '')::UUID;
    v_tipo           := NULLIF(TRIM(p_params->>'tipo'), '');
    v_estado         := NULLIF(TRIM(p_params->>'estado'), '');
    v_search         := NULLIF(TRIM(p_params->>'search'), '');
    v_limit          := LEAST(COALESCE((p_params->>'limit')::INT, 20), 100);

    IF v_search IS NOT NULL THEN
        v_pattern := '%' || v_search || '%';
    END IF;

    IF p_params ? 'cursorId' AND (p_params->>'cursorId') IS NOT NULL AND (p_params->>'cursorId') <> '' THEN
        v_cursor_creado_en := (p_params->>'cursorCreadoEn')::TIMESTAMPTZ;
        v_cursor_id        := (p_params->>'cursorId')::UUID;
    END IF;

    WITH base_matriculas AS (
        SELECT 
            m.id,
            m.codigo,
            m.fecha_matricula::TEXT AS fecha_matricula,
            m.tipo,
            m.estado,
            m.es_repitente,
            m.colegio_procedencia,
            m.fecha_retiro::TEXT AS fecha_retiro,
            m.motivo_retiro,
            m.observaciones,
            m.registrado_por_id,
            m.creado_en,
            m.actualizado_en::TEXT AS actualizado_en,
            -- Año académico
            m.anio_academico_id,
            a.anio AS anio_numero,
            -- Grado y Sección
            sec.grado_id,
            g.numero AS grado_numero,
            g.nombre AS grado_nombre,
            m.seccion_id,
            sec.nombre AS seccion_nombre,
            -- Estudiante y Persona
            e.id AS estudiante_id,
            e.codigo AS estudiante_codigo,
            e.estado AS estudiante_estado,
            p.nombres AS persona_nombres,
            p.apellido_paterno AS persona_apellido_paterno,
            p.apellido_materno AS persona_apellido_materno,
            CASE 
                WHEN p.apellido_materno IS NOT NULL AND TRIM(p.apellido_materno) <> '' 
                THEN p.apellido_paterno || ' ' || p.apellido_materno
                ELSE p.apellido_paterno 
            END AS persona_apellidos,
            p.tipo_documento AS persona_tipo_documento,
            p.numero_documento AS persona_numero_documento
        FROM matriculas m
        INNER JOIN anios_academicos a ON m.anio_academico_id = a.id
        INNER JOIN secciones sec ON m.seccion_id = sec.id
        INNER JOIN grados g ON sec.grado_id = g.id
        INNER JOIN estudiantes e ON m.estudiante_id = e.id
        INNER JOIN personas p ON e.persona_id = p.id
        WHERE (v_id IS NULL OR m.id = v_id)
          AND (v_anio_id IS NULL OR m.anio_academico_id = v_anio_id)
          AND (v_grado_id IS NULL OR sec.grado_id = v_grado_id)
          AND (v_seccion_id IS NULL OR m.seccion_id = v_seccion_id)
          AND (v_tipo IS NULL OR m.tipo = v_tipo)
          AND (v_estado IS NULL OR m.estado = v_estado)
          AND (
              v_pattern IS NULL
              OR m.codigo ILIKE v_pattern
              OR e.codigo ILIKE v_pattern
              OR p.numero_documento ILIKE v_pattern
              OR p.nombres ILIKE v_pattern
              OR p.apellido_paterno ILIKE v_pattern
              OR p.apellido_materno ILIKE v_pattern
              OR fn_nombre_coincide(p.apellido_paterno, p.apellido_materno, p.nombres, v_search)
          )
    ),
    filtradas AS (
        SELECT *
        FROM base_matriculas bm
        WHERE (
            v_cursor_id IS NULL 
            OR (bm.creado_en, bm.id) < (v_cursor_creado_en, v_cursor_id)
        )
        ORDER BY bm.creado_en DESC, bm.id DESC
        LIMIT (v_limit + 1)
    ),
    con_numero AS (
        SELECT *, ROW_NUMBER() OVER () AS rn FROM filtradas
    )
    SELECT 
        COUNT(*) > v_limit,
        COALESCE(
            jsonb_agg(
                jsonb_build_object(
                    'id', f.id,
                    'codigo', f.codigo,
                    'fechaMatricula', f.fecha_matricula,
                    'tipo', f.tipo,
                    'estado', f.estado,
                    'esRepitente', f.es_repitente,
                    'colegioProcedencia', f.colegio_procedencia,
                    'fechaRetiro', f.fecha_retiro,
                    'motivoRetiro', f.motivo_retiro,
                    'observaciones', f.observaciones,
                    'registradoPorId', f.registrado_por_id,
                    'creadoEn', f.creado_en::TEXT,
                    'actualizadoEn', f.actualizado_en,
                    'anioAcademicoId', f.anio_academico_id,
                    'anioNumero', f.anio_numero,
                    'gradoId', f.grado_id,
                    'gradoNumero', f.grado_numero,
                    'gradoNombre', f.grado_nombre,
                    'seccionId', f.seccion_id,
                    'seccionNombre', f.seccion_nombre,
                    'estudiante', jsonb_build_object(
                        'id', f.estudiante_id,
                        'codigo', f.estudiante_codigo,
                        'nombres', f.persona_nombres,
                        'apellidos', f.persona_apellidos,
                        'tipoDocumento', f.persona_tipo_documento,
                        'numeroDocumento', f.persona_numero_documento,
                        'estado', f.estudiante_estado
                    )
                )
            ) FILTER (WHERE f.rn <= v_limit),
            '[]'::jsonb
        ),
        MAX(CASE WHEN f.rn = v_limit THEN f.creado_en::text END),
        MAX(CASE WHEN f.rn = v_limit THEN f.id::text END)::uuid
    INTO v_has_more, v_items, v_next_creado_en, v_next_id
    FROM con_numero f;

    IF NOT v_has_more THEN
        v_next_creado_en := NULL;
        v_next_id        := NULL;
    END IF;

    RETURN jsonb_build_object(
        'data', v_items,
        'hasMore', v_has_more,
        'nextCursorCreadoEn', v_next_creado_en,
        'nextCursorId', v_next_id
    );
END;
$$;
