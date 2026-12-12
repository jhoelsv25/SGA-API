-- ============================================================================
-- Función: fn_obtener_detalle_docente
-- Descripción: Consulta modular del perfil del docente por vista para evitar
--              sobrecarga en una sola llamada:
--              - 'resumen'   : año lectivo, totales KPI y conteos por pestaña
--              - 'secciones' : carga académica y tutorías
--              - 'horario'   : bloques del horario semanal
--              - 'historico' : notas del horario, últimas sesiones y observaciones
--              - 'todo'      : compatibilidad completa
-- ============================================================================

DROP FUNCTION IF EXISTS fn_obtener_detalle_docente(UUID);

CREATE OR REPLACE FUNCTION fn_obtener_detalle_docente(
  p_docente_id UUID,
  p_vista TEXT DEFAULT 'todo'
)
RETURNS JSONB
LANGUAGE plpgsql
STABLE
AS $$
DECLARE
  v_vista            TEXT := COALESCE(NULLIF(LOWER(TRIM(p_vista)), ''), 'todo');
  v_anio_id          UUID;
  v_anio_json        JSONB;
  v_carga            JSONB := '[]'::jsonb;
  v_tutorias         JSONB := '[]'::jsonb;
  v_horario          JSONB := '[]'::jsonb;
  v_resumen_sesiones JSONB := jsonb_build_object(
    'total', 0, 'cumplidas', 0, 'parciales', 0,
    'noCumplidas', 0, 'justificadas', 0, 'pendientes', 0, 'minutosPerdidos', 0
  );
  v_ultimas_sesiones JSONB := '[]'::jsonb;
  v_observaciones    JSONB := '[]'::jsonb;
  v_obs_horario      JSONB := '[]'::jsonb;
  v_conteos          JSONB := jsonb_build_object(
    'cursos', 0, 'tutorias', 0, 'horasPlan', 0, 'bloquesHorario', 0,
    'notasHorario', 0, 'observacionesAula', 0
  );
BEGIN
  -- Año académico vigente (prioriza 'en_curso' sobre 'planificacion')
  SELECT
    a.id,
    jsonb_build_object('id', a.id, 'anio', a.anio, 'estado', a.estado)
  INTO v_anio_id, v_anio_json
  FROM anios_academicos a
  WHERE a.estado IN ('en_curso', 'planificacion')
  ORDER BY CASE WHEN a.estado = 'en_curso' THEN 0 ELSE 1 END, a.anio DESC
  LIMIT 1;

  -- Vista: resumen (KPIs y conteos rápidos sin traer listas pesadas)
  IF v_vista IN ('resumen', 'todo') THEN
    SELECT jsonb_build_object(
      'total', count(*)::int,
      'cumplidas', count(*) FILTER (WHERE sc.estado = 'cumplida')::int,
      'parciales', count(*) FILTER (WHERE sc.estado = 'parcial')::int,
      'noCumplidas', count(*) FILTER (WHERE sc.estado = 'no_cumplida')::int,
      'justificadas', count(*) FILTER (WHERE sc.estado = 'justificada')::int,
      'pendientes', count(*) FILTER (WHERE sc.estado IN ('pendiente', 'en_curso'))::int,
      'minutosPerdidos', COALESCE(SUM(CASE WHEN sc.estado <> 'justificada' THEN sc.minutos_perdidos ELSE 0 END), 0)::int
    )
    INTO v_resumen_sesiones
    FROM sesiones_clase sc
    INNER JOIN horarios h ON h.id = sc.horario_id
    INNER JOIN secciones s ON s.id = h.seccion_id
    WHERE sc.docente_id = p_docente_id
      AND (v_anio_id IS NULL OR s.anio_academico_id = v_anio_id)
      AND NOT (
        sc.estado IN ('pendiente', 'no_cumplida', 'justificada')
        AND sc.firmada_inicio_en IS NULL
        AND sc.firmada_fin_en IS NULL
        AND (EXISTS (SELECT 1 FROM feriados f WHERE f.vigente AND f.fecha = sc.fecha) OR EXISTS (
          SELECT 1 FROM calendario_eventos evento
          WHERE evento.anio_academico_id = s.anio_academico_id
            AND evento.suspende_clases
            AND evento.dado_de_baja_en IS NULL
            AND sc.fecha BETWEEN evento.fecha_inicio AND evento.fecha_fin
        ))
      );

    SELECT jsonb_build_object(
      'cursos', COALESCE((
        SELECT count(*)::int
        FROM cursos_seccion cs
        INNER JOIN secciones s ON s.id = cs.seccion_id
        WHERE cs.docente_id = p_docente_id
          AND (v_anio_id IS NULL OR s.anio_academico_id = v_anio_id)
      ), 0),
      'tutorias', COALESCE((
        SELECT count(*)::int
        FROM secciones s
        WHERE s.tutor_id = p_docente_id
          AND (v_anio_id IS NULL OR s.anio_academico_id = v_anio_id)
      ), 0),
      'horasPlan', COALESCE((
        SELECT ROUND(SUM(EXTRACT(EPOCH FROM (h.hora_fin - h.hora_inicio)) / 2700.0))::int
        FROM horarios h
        INNER JOIN cursos_seccion cs ON cs.id = h.curso_seccion_id
        INNER JOIN secciones s ON s.id = h.seccion_id
        WHERE cs.docente_id = p_docente_id
          AND (v_anio_id IS NULL OR s.anio_academico_id = v_anio_id)
          AND h.tipo_bloque = 'clase'
      ), 0),
      'bloquesHorario', COALESCE((
        SELECT count(*)::int
        FROM horarios h
        INNER JOIN cursos_seccion cs ON cs.id = h.curso_seccion_id
        INNER JOIN secciones s ON s.id = h.seccion_id
        WHERE cs.docente_id = p_docente_id
          AND (v_anio_id IS NULL OR s.anio_academico_id = v_anio_id)
          AND h.tipo_bloque = 'clase'
      ), 0),
      'notasHorario', COALESCE((
        SELECT count(*)::int
        FROM horarios_observaciones ho
        INNER JOIN horarios h ON h.id = ho.horario_id
        INNER JOIN cursos_seccion cs ON cs.id = h.curso_seccion_id
        WHERE cs.docente_id = p_docente_id
      ), 0),
      'observacionesAula', COALESCE((
        SELECT count(*)::int
        FROM observaciones_aula oa
        WHERE oa.docente_id = p_docente_id
      ), 0)
    )
    INTO v_conteos;
  END IF;

  -- Vista: secciones y carga académica
  IF v_vista IN ('secciones', 'todo') AND v_anio_id IS NOT NULL THEN
    SELECT COALESCE(jsonb_agg(item ORDER BY (item->>'gradoNumero')::int, item->>'seccionNombre', item->>'cursoNombre'), '[]'::jsonb)
    INTO v_carga
    FROM (
      SELECT jsonb_build_object(
        'cursoSeccionId', cs.id,
        'cursoNombre', c.nombre,
        'colorHex', c.color_hex,
        'seccionId', s.id,
        'gradoId', g.id,
        'gradoNumero', g.numero,
        'gradoNombre', g.nombre,
        'seccionNombre', s.nombre,
        'horasSemanales', COALESCE((
          SELECT ROUND(SUM(EXTRACT(EPOCH FROM (h.hora_fin - h.hora_inicio)) / 2700.0))::int
          FROM horarios h
          WHERE h.curso_seccion_id = cs.id
            AND h.tipo_bloque = 'clase'
        ), 0),
        'totalEstudiantes', (
          SELECT count(*)::int
          FROM matriculas m
          WHERE m.seccion_id = s.id
            AND m.estado IN ('matriculado', 'vigente')
        )
      ) AS item
      FROM cursos_seccion cs
      INNER JOIN cursos c ON c.id = cs.curso_id
      INNER JOIN secciones s ON s.id = cs.seccion_id
      INNER JOIN grados g ON g.id = s.grado_id
      WHERE cs.docente_id = p_docente_id
        AND s.anio_academico_id = v_anio_id
    ) sub;

    SELECT COALESCE(jsonb_agg(
      jsonb_build_object(
        'seccionId', s.id,
        'gradoId', g.id,
        'gradoNumero', g.numero,
        'gradoNombre', g.nombre,
        'seccionNombre', s.nombre,
        'aula', s.aula,
        'totalEstudiantes', (
          SELECT count(*)::int
          FROM matriculas m
          WHERE m.seccion_id = s.id
            AND m.estado IN ('matriculado', 'vigente')
        )
      )
      ORDER BY g.numero, s.nombre
    ), '[]'::jsonb)
    INTO v_tutorias
    FROM secciones s
    INNER JOIN grados g ON g.id = s.grado_id
    WHERE s.tutor_id = p_docente_id
      AND s.anio_academico_id = v_anio_id;
  END IF;

  -- Vista: horario semanal
  IF v_vista IN ('horario', 'todo') AND v_anio_id IS NOT NULL THEN
    SELECT COALESCE(jsonb_agg(
      jsonb_build_object(
        'id', h.id,
        'diaSemana', h.dia_semana,
        'horaInicio', to_char(h.hora_inicio, 'HH24:MI'),
        'horaFin', to_char(h.hora_fin, 'HH24:MI'),
        'cursoNombre', c.nombre,
        'colorHex', c.color_hex,
        'seccionId', s.id,
        'gradoId', g.id,
        'gradoNumero', g.numero,
        'seccionNombre', s.nombre,
        'aula', h.aula
      )
      ORDER BY h.dia_semana, h.hora_inicio
    ), '[]'::jsonb)
    INTO v_horario
    FROM horarios h
    INNER JOIN cursos_seccion cs ON cs.id = h.curso_seccion_id
    INNER JOIN cursos c ON c.id = cs.curso_id
    INNER JOIN secciones s ON s.id = h.seccion_id
    INNER JOIN grados g ON g.id = s.grado_id
    WHERE cs.docente_id = p_docente_id
      AND s.anio_academico_id = v_anio_id
      AND h.tipo_bloque = 'clase';
  END IF;

  -- Vista: sesiones de clase (incluye tema planificado, propósito y observaciones)
  IF v_vista IN ('sesiones', 'historico', 'todo') THEN
    SELECT COALESCE(jsonb_agg(row_json), '[]'::jsonb)
    INTO v_ultimas_sesiones
    FROM (
      SELECT jsonb_build_object(
        'id', sc.id,
        'fecha', sc.fecha,
        'horaInicio', COALESCE(to_char(sc.hora_inicio_plan, 'HH24:MI'), to_char(h.hora_inicio, 'HH24:MI')),
        'horaFin', COALESCE(to_char(sc.hora_fin_plan, 'HH24:MI'), to_char(h.hora_fin, 'HH24:MI')),
        'cursoNombre', c.nombre,
        'seccionNombre', concat(g.numero, '.° ', s.nombre),
        'estado', sc.estado,
        'tema', COALESCE(NULLIF(TRIM(sc.tema), ''), NULLIF(TRIM(ps.titulo), '')),
        'proposito', ps.proposito,
        'evidencia', ps.evidencia,
        'observaciones', sc.observaciones,
        'justificacion', sc.justificacion,
        'planificada', (ps.id IS NOT NULL),
        'minutosPerdidos', sc.minutos_perdidos
      ) AS row_json
      FROM sesiones_clase sc
      INNER JOIN horarios h ON h.id = sc.horario_id
      INNER JOIN cursos_seccion cs ON cs.id = h.curso_seccion_id
      INNER JOIN cursos c ON c.id = cs.curso_id
      INNER JOIN secciones s ON s.id = h.seccion_id
      INNER JOIN grados g ON g.id = s.grado_id
      LEFT JOIN LATERAL (
        SELECT p.id, p.titulo, p.proposito, p.evidencia
        FROM planificaciones_sesion p
        WHERE p.sesion_clase_id = sc.id
           OR (p.horario_id = sc.horario_id AND p.fecha = sc.fecha AND p.docente_id = sc.docente_id)
        ORDER BY CASE WHEN p.sesion_clase_id = sc.id THEN 0 ELSE 1 END, p.actualizado_en DESC
        LIMIT 1
      ) ps ON TRUE
      WHERE sc.docente_id = p_docente_id
        AND (v_anio_id IS NULL OR s.anio_academico_id = v_anio_id)
        AND NOT (
          sc.estado IN ('pendiente', 'no_cumplida', 'justificada')
          AND sc.firmada_inicio_en IS NULL
          AND sc.firmada_fin_en IS NULL
          AND (EXISTS (SELECT 1 FROM feriados f WHERE f.vigente AND f.fecha = sc.fecha) OR EXISTS (
            SELECT 1 FROM calendario_eventos evento
            WHERE evento.anio_academico_id = s.anio_academico_id
              AND evento.suspende_clases
              AND evento.dado_de_baja_en IS NULL
              AND sc.fecha BETWEEN evento.fecha_inicio AND evento.fecha_fin
          ))
        )
      ORDER BY sc.fecha DESC, sc.hora_inicio_plan DESC
      LIMIT 100
    ) sub;
  END IF;

  -- Vista: observaciones de aula
  IF v_vista IN ('observaciones', 'historico', 'todo') THEN
    SELECT COALESCE(jsonb_agg(row_json), '[]'::jsonb)
    INTO v_observaciones
    FROM (
      SELECT jsonb_build_object(
        'id', oa.id,
        'fecha', oa.fecha,
        'horaInicio', to_char(oa.hora_inicio_programada, 'HH24:MI'),
        'horaFin', to_char(oa.hora_fin_programada, 'HH24:MI'),
        'cursoNombre', c.nombre,
        'seccionNombre', concat(g.numero, '.° ', s.nombre),
        'estado', oa.estado
      ) AS row_json
      FROM observaciones_aula oa
      INNER JOIN cursos_seccion cs ON cs.id = oa.curso_seccion_id
      INNER JOIN cursos c ON c.id = cs.curso_id
      INNER JOIN secciones s ON s.id = cs.seccion_id
      INNER JOIN grados g ON g.id = s.grado_id
      WHERE oa.docente_id = p_docente_id
      ORDER BY oa.fecha DESC, oa.hora_inicio_programada DESC
      LIMIT 50
    ) sub;
  END IF;

  -- Vista: notas del horario
  IF v_vista IN ('notas', 'historico', 'todo') THEN
    SELECT COALESCE(jsonb_agg(row_json), '[]'::jsonb)
    INTO v_obs_horario
    FROM (
      SELECT jsonb_build_object(
        'id', ho.id,
        'seccionId', ho.seccion_id,
        'horarioId', ho.horario_id,
        'fechaClase', CASE WHEN ho.fecha_clase IS NOT NULL THEN to_char(ho.fecha_clase, 'YYYY-MM-DD') ELSE NULL END,
        'diaSemana', ho.dia_semana,
        'horaInicio', ho.hora_inicio,
        'horaFin', ho.hora_fin,
        'cursoNombre', ho.curso_nombre,
        'seccionNombre', concat(g.numero, '.° ', s.nombre),
        'tipo', ho.tipo,
        'contenido', ho.contenido,
        'documentoUrl', ho.documento_url,
        'autorNombre', COALESCE(
          NULLIF(TRIM(concat_ws(' ', p.apellido_paterno, p.apellido_materno, p.nombres)), ''),
          u.nombre_usuario
        ),
        'autorRol', ho.rol_autor,
        'creadoEn', ho.creado_en
      ) AS row_json
      FROM horarios_observaciones ho
      INNER JOIN horarios h ON h.id = ho.horario_id
      INNER JOIN cursos_seccion cs ON cs.id = h.curso_seccion_id
      INNER JOIN secciones s ON s.id = ho.seccion_id
      INNER JOIN grados g ON g.id = s.grado_id
      INNER JOIN usuarios u ON u.id = ho.usuario_id
      LEFT JOIN personas p ON p.id = u.persona_id
      WHERE cs.docente_id = p_docente_id
      ORDER BY ho.creado_en DESC
      LIMIT 500
    ) sub;
  END IF;

  RETURN jsonb_build_object(
    'anioAcademico', v_anio_json,
    'conteos', v_conteos,
    'cargaActual', v_carga,
    'tutorias', v_tutorias,
    'horarioSemanal', v_horario,
    'resumenSesiones', COALESCE(v_resumen_sesiones, jsonb_build_object(
      'total', 0, 'cumplidas', 0, 'parciales', 0,
      'noCumplidas', 0, 'justificadas', 0, 'pendientes', 0, 'minutosPerdidos', 0
    )),
    'ultimasSesiones', v_ultimas_sesiones,
    'ultimasObservaciones', v_observaciones,
    'observacionesHorario', v_obs_horario
  );
END;
$$;
