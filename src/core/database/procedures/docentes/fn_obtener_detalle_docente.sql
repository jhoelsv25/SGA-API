-- ============================================================================
-- Función: fn_obtener_detalle_docente
-- Descripción: Devuelve en una sola consulta JSONB el perfil académico y
--              operativo de un docente: año lectivo vigente, carga actual,
--              tutorías, horario semanal, resumen e histórico de sesiones y
--              observaciones de aula.
-- Parámetro: p_docente_id (UUID)
-- Retorno: JSONB
-- ============================================================================

CREATE OR REPLACE FUNCTION fn_obtener_detalle_docente(p_docente_id UUID)
RETURNS JSONB
LANGUAGE plpgsql
STABLE
AS $$
DECLARE
  v_anio_id          UUID;
  v_anio_json        JSONB;
  v_carga            JSONB;
  v_tutorias         JSONB;
  v_horario          JSONB;
  v_resumen_sesiones JSONB;
  v_ultimas_sesiones JSONB;
  v_observaciones    JSONB;
BEGIN
  -- 1. Año académico vigente (prioriza 'en_curso' sobre 'planificacion')
  SELECT
    a.id,
    jsonb_build_object('id', a.id, 'anio', a.anio, 'estado', a.estado)
  INTO v_anio_id, v_anio_json
  FROM anios_academicos a
  WHERE a.estado IN ('en_curso', 'planificacion')
  ORDER BY CASE WHEN a.estado = 'en_curso' THEN 0 ELSE 1 END, a.anio DESC
  LIMIT 1;

  -- 2. Carga académica actual (cursos y secciones asignadas)
  IF v_anio_id IS NOT NULL THEN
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

    -- 3. Tutorías de sección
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

    -- 4. Horario semanal del docente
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
  ELSE
    v_carga := '[]'::jsonb;
    v_tutorias := '[]'::jsonb;
    v_horario := '[]'::jsonb;
  END IF;

  -- 5. Resumen de sesiones de clase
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
    AND (v_anio_id IS NULL OR s.anio_academico_id = v_anio_id);

  -- 6. Últimas 50 sesiones de clase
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
      'tema', sc.tema,
      'minutosPerdidos', sc.minutos_perdidos
    ) AS row_json
    FROM sesiones_clase sc
    INNER JOIN horarios h ON h.id = sc.horario_id
    INNER JOIN cursos_seccion cs ON cs.id = h.curso_seccion_id
    INNER JOIN cursos c ON c.id = cs.curso_id
    INNER JOIN secciones s ON s.id = h.seccion_id
    INNER JOIN grados g ON g.id = s.grado_id
    WHERE sc.docente_id = p_docente_id
      AND (v_anio_id IS NULL OR s.anio_academico_id = v_anio_id)
    ORDER BY sc.fecha DESC, sc.hora_inicio_plan DESC
    LIMIT 50
  ) sub;

  -- 7. Últimas 20 observaciones de aula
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
    LIMIT 20
  ) sub;

  RETURN jsonb_build_object(
    'anioAcademico', v_anio_json,
    'cargaActual', v_carga,
    'tutorias', v_tutorias,
    'horarioSemanal', v_horario,
    'resumenSesiones', COALESCE(v_resumen_sesiones, jsonb_build_object(
      'total', 0, 'cumplidas', 0, 'parciales', 0,
      'noCumplidas', 0, 'justificadas', 0, 'pendientes', 0, 'minutosPerdidos', 0
    )),
    'ultimasSesiones', v_ultimas_sesiones,
    'ultimasObservaciones', v_observaciones
  );
END;
$$;
