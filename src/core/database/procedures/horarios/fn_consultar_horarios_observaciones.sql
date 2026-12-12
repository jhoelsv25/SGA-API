-- ============================================================================
-- Función: fn_consultar_horarios_observaciones
-- Descripción: Consulta paginada y filtrable del histórico de notas y
--              observaciones del horario escolar (por sección o por docente),
--              devolviendo en un solo round-trip: data, meta y filtros activos.
-- ============================================================================

DROP FUNCTION IF EXISTS fn_consultar_horarios_observaciones(UUID, UUID, UUID, TEXT, TEXT, TEXT, TEXT, INT, INT);

CREATE OR REPLACE FUNCTION fn_consultar_horarios_observaciones(
  p_seccion_id UUID DEFAULT NULL,
  p_docente_id UUID DEFAULT NULL,
  p_horario_id UUID DEFAULT NULL,
  p_tipo       TEXT DEFAULT NULL,
  p_curso      TEXT DEFAULT NULL,
  p_mes        TEXT DEFAULT NULL,
  p_search     TEXT DEFAULT NULL,
  p_page       INT  DEFAULT 1,
  p_limit      INT  DEFAULT 8
)
RETURNS JSONB
LANGUAGE plpgsql
STABLE
AS $$
DECLARE
  v_page        INT := GREATEST(1, COALESCE(p_page, 1));
  v_limit       INT := LEAST(50, GREATEST(1, COALESCE(p_limit, 8)));
  v_offset      INT := (v_page - 1) * v_limit;
  v_search      TEXT := NULLIF(TRIM(COALESCE(p_search, '')), '');
  v_patron      TEXT := CASE WHEN v_search IS NOT NULL THEN '%' || fn_normalizar_busqueda(v_search) || '%' ELSE NULL END;
  v_total       INT := 0;
  v_total_pages INT := 1;
  v_data        JSONB := '[]'::jsonb;
  v_cursos      JSONB := '[]'::jsonb;
  v_secciones   JSONB := '[]'::jsonb;
  v_meses       JSONB := '[]'::jsonb;
BEGIN
  -- 1. Metadatos de filtros disponibles para el alcance (sección o docente)
  WITH base_scope AS (
    SELECT
      ho.curso_nombre,
      ho.seccion_id,
      concat(g.numero, '.° ', s.nombre) AS seccion_nombre,
      g.numero AS grado_numero,
      s.nombre AS sec_letra,
      to_char(
        COALESCE(ho.fecha_clase, (ho.creado_en AT TIME ZONE 'UTC' AT TIME ZONE 'America/Lima')::date),
        'YYYY-MM'
      ) AS mes
    FROM horarios_observaciones ho
    INNER JOIN secciones s ON s.id = ho.seccion_id
    INNER JOIN grados g ON g.id = s.grado_id
    LEFT JOIN horarios h ON h.id = ho.horario_id
    LEFT JOIN cursos_seccion cs ON cs.id = h.curso_seccion_id
    WHERE (p_docente_id IS NULL OR cs.docente_id = p_docente_id)
      AND (p_docente_id IS NOT NULL OR p_seccion_id IS NULL OR ho.seccion_id = p_seccion_id)
  )
  SELECT
    COALESCE((
      SELECT jsonb_agg(c ORDER BY c)
      FROM (SELECT DISTINCT curso_nombre AS c FROM base_scope WHERE curso_nombre IS NOT NULL) t
    ), '[]'::jsonb),
    COALESCE((
      SELECT jsonb_agg(jsonb_build_object('id', seccion_id, 'nombre', seccion_nombre) ORDER BY grado_numero, sec_letra)
      FROM (SELECT DISTINCT seccion_id, seccion_nombre, grado_numero, sec_letra FROM base_scope) t
    ), '[]'::jsonb),
    COALESCE((
      SELECT jsonb_agg(m ORDER BY m DESC)
      FROM (SELECT DISTINCT mes AS m FROM base_scope WHERE mes IS NOT NULL) t
    ), '[]'::jsonb)
  INTO v_cursos, v_secciones, v_meses;

  -- 2. Registros filtrados + total + página solicitada
  WITH filtrados AS (
    SELECT
      ho.id,
      ho.seccion_id,
      ho.horario_id,
      ho.fecha_clase,
      ho.dia_semana,
      ho.hora_inicio,
      ho.hora_fin,
      ho.curso_nombre,
      concat(g.numero, '.° ', s.nombre) AS seccion_nombre,
      ho.tipo,
      ho.contenido,
      ho.documento_url,
      ho.usuario_id AS autor_id,
      COALESCE(
        NULLIF(TRIM(concat_ws(' ', p.apellido_paterno, p.apellido_materno, p.nombres)), ''),
        u.nombre_usuario
      ) AS autor_nombre,
      ho.rol_autor AS autor_rol,
      ho.creado_en,
      COUNT(*) OVER()::int AS total_count
    FROM horarios_observaciones ho
    INNER JOIN secciones s ON s.id = ho.seccion_id
    INNER JOIN grados g ON g.id = s.grado_id
    INNER JOIN usuarios u ON u.id = ho.usuario_id
    LEFT JOIN personas p ON p.id = u.persona_id
    LEFT JOIN horarios h ON h.id = ho.horario_id
    LEFT JOIN cursos_seccion cs ON cs.id = h.curso_seccion_id
    WHERE (p_seccion_id IS NULL OR ho.seccion_id = p_seccion_id)
      AND (p_docente_id IS NULL OR cs.docente_id = p_docente_id)
      AND (p_horario_id IS NULL OR ho.horario_id = p_horario_id)
      AND (p_tipo IS NULL OR ho.tipo = p_tipo)
      AND (p_curso IS NULL OR ho.curso_nombre = p_curso)
      AND (
        p_mes IS NULL
        OR to_char(
          COALESCE(ho.fecha_clase, (ho.creado_en AT TIME ZONE 'UTC' AT TIME ZONE 'America/Lima')::date),
          'YYYY-MM'
        ) = p_mes
      )
      AND (
        v_patron IS NULL
        OR fn_normalizar_busqueda(ho.contenido) LIKE v_patron
        OR fn_normalizar_busqueda(ho.curso_nombre) LIKE v_patron
        OR fn_normalizar_busqueda(u.nombre_usuario) LIKE v_patron
        OR fn_nombre_coincide(p.apellido_paterno, p.apellido_materno, p.nombres, v_search)
        OR to_char(ho.fecha_clase, 'DD/MM/YYYY') LIKE v_patron
        OR to_char(ho.fecha_clase, 'YYYY-MM-DD') LIKE v_patron
      )
    ORDER BY ho.creado_en DESC
    LIMIT v_limit
    OFFSET v_offset
  )
  SELECT
    COALESCE(MAX(total_count), 0),
    COALESCE(jsonb_agg(
      jsonb_build_object(
        'id', id,
        'seccionId', seccion_id,
        'horarioId', horario_id,
        'fechaClase', CASE WHEN fecha_clase IS NOT NULL THEN to_char(fecha_clase, 'YYYY-MM-DD') ELSE NULL END,
        'diaSemana', dia_semana,
        'horaInicio', hora_inicio,
        'horaFin', hora_fin,
        'cursoNombre', curso_nombre,
        'seccionNombre', seccion_nombre,
        'tipo', tipo,
        'contenido', contenido,
        'documentoUrl', documento_url,
        'autorId', autor_id,
        'autorNombre', autor_nombre,
        'autorRol', autor_rol,
        'creadoEn', creado_en
      )
      ORDER BY creado_en DESC
    ), '[]'::jsonb)
  INTO v_total, v_data
  FROM filtrados;

  -- Si pidió una página mayor al total (sin filas), aún debemos saber el total exacto cuando v_offset > 0
  IF v_total = 0 AND v_offset > 0 THEN
    SELECT COUNT(*)::int
    INTO v_total
    FROM horarios_observaciones ho
    INNER JOIN usuarios u ON u.id = ho.usuario_id
    LEFT JOIN personas p ON p.id = u.persona_id
    LEFT JOIN horarios h ON h.id = ho.horario_id
    LEFT JOIN cursos_seccion cs ON cs.id = h.curso_seccion_id
    WHERE (p_seccion_id IS NULL OR ho.seccion_id = p_seccion_id)
      AND (p_docente_id IS NULL OR cs.docente_id = p_docente_id)
      AND (p_horario_id IS NULL OR ho.horario_id = p_horario_id)
      AND (p_tipo IS NULL OR ho.tipo = p_tipo)
      AND (p_curso IS NULL OR ho.curso_nombre = p_curso)
      AND (
        p_mes IS NULL
        OR to_char(
          COALESCE(ho.fecha_clase, (ho.creado_en AT TIME ZONE 'UTC' AT TIME ZONE 'America/Lima')::date),
          'YYYY-MM'
        ) = p_mes
      )
      AND (
        v_patron IS NULL
        OR fn_normalizar_busqueda(ho.contenido) LIKE v_patron
        OR fn_normalizar_busqueda(ho.curso_nombre) LIKE v_patron
        OR fn_normalizar_busqueda(u.nombre_usuario) LIKE v_patron
        OR fn_nombre_coincide(p.apellido_paterno, p.apellido_materno, p.nombres, v_search)
        OR to_char(ho.fecha_clase, 'DD/MM/YYYY') LIKE v_patron
        OR to_char(ho.fecha_clase, 'YYYY-MM-DD') LIKE v_patron
      );
  END IF;

  v_total_pages := GREATEST(1, CEIL(v_total::numeric / v_limit::numeric)::int);

  RETURN jsonb_build_object(
    'data', v_data,
    'meta', jsonb_build_object(
      'page', v_page,
      'limit', v_limit,
      'total', v_total,
      'totalPages', v_total_pages
    ),
    'filtros', jsonb_build_object(
      'cursos', v_cursos,
      'secciones', v_secciones,
      'meses', v_meses
    )
  );
END;
$$;
