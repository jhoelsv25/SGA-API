-- ============================================================================
-- Función: fn_obtener_detalle_estudiante
-- Descripción: Consulta modular del perfil del estudiante por vista para evitar
--              sobrecarga en una sola llamada:
--              - 'resumen'    : año lectivo, matrícula vigente, KPIs y conteos
--              - 'asistencia' : historial de asistencias por curso
--              - 'academico'  : historial de matrículas, libretas y tareas
--              - 'conducta'   : incidencias de conducta y observaciones
--              - 'horario'    : horario semanal de la sección vigente
--              - 'todo'       : compatibilidad completa
-- ============================================================================

DROP FUNCTION IF EXISTS fn_obtener_detalle_estudiante(UUID, TEXT);

CREATE OR REPLACE FUNCTION fn_obtener_detalle_estudiante(
  p_estudiante_id UUID,
  p_vista TEXT DEFAULT 'resumen'
)
RETURNS JSONB
LANGUAGE plpgsql
STABLE
AS $$
DECLARE
  v_vista              TEXT := COALESCE(NULLIF(LOWER(TRIM(p_vista)), ''), 'resumen');
  v_anio_id            UUID;
  v_anio_json          JSONB;
  v_matricula_id       UUID;
  v_seccion_id         UUID;
  v_matricula_actual   JSONB;
  v_resumen_asistencia JSONB := jsonb_build_object(
    'total', 0, 'presentes', 0, 'tardanzas', 0, 'faltas', 0, 'justificadas', 0, 'porcentajeAsistencia', 0
  );
  v_resumen_tareas     JSONB := jsonb_build_object(
    'total', 0, 'entregadas', 0, 'calificadas', 0, 'pendientes', 0, 'tardias', 0, 'promedioNota', NULL
  );
  v_resumen_conducta   JSONB := jsonb_build_object(
    'totalIncidencias', 0, 'meritos', 0, 'faltas', 0, 'observaciones', 0
  );
  v_conteos            JSONB := jsonb_build_object(
    'asistencias', 0, 'libretas', 0, 'tareas', 0, 'incidencias', 0,
    'observaciones', 0, 'matriculas', 0, 'bloquesHorario', 0, 'cursos', 0
  );
  v_asistencias        JSONB := '[]'::jsonb;
  v_matriculas         JSONB := '[]'::jsonb;
  v_libretas           JSONB := '[]'::jsonb;
  v_tareas             JSONB := '[]'::jsonb;
  v_incidencias        JSONB := '[]'::jsonb;
  v_observaciones      JSONB := '[]'::jsonb;
  v_horario            JSONB := '[]'::jsonb;
BEGIN
  -- Año académico vigente (prioriza 'en_curso' sobre 'planificacion', luego el más reciente)
  SELECT
    a.id,
    jsonb_build_object('id', a.id, 'anio', a.anio, 'estado', a.estado)
  INTO v_anio_id, v_anio_json
  FROM anios_academicos a
  ORDER BY
    CASE WHEN a.estado = 'en_curso' THEN 0 WHEN a.estado = 'planificacion' THEN 1 ELSE 2 END,
    a.anio DESC
  LIMIT 1;

  -- Matrícula actual (del año vigente o la más reciente del estudiante)
  SELECT
    m.id,
    m.seccion_id,
    jsonb_build_object(
      'id', m.id,
      'codigo', m.codigo,
      'estado', m.estado,
      'tipo', m.tipo,
      'fechaMatricula', to_char(m.fecha_matricula, 'YYYY-MM-DD'),
      'esRepitente', m.es_repitente,
      'colegioProcedencia', m.colegio_procedencia,
      'anio', aa.anio,
      'seccionId', s.id,
      'seccionNombre', s.nombre,
      'aula', s.aula,
      'gradoId', g.id,
      'gradoNumero', g.numero,
      'gradoNombre', g.nombre,
      'tutorId', d.id,
      'tutorNombre', CASE
        WHEN pt.id IS NOT NULL THEN TRIM(pt.apellido_paterno || ' ' || pt.apellido_materno || ', ' || pt.nombres)
        ELSE NULL
      END
    )
  INTO v_matricula_id, v_seccion_id, v_matricula_actual
  FROM matriculas m
  INNER JOIN anios_academicos aa ON aa.id = m.anio_academico_id
  INNER JOIN secciones s ON s.id = m.seccion_id
  INNER JOIN grados g ON g.id = s.grado_id
  LEFT JOIN docentes d ON d.id = s.tutor_id
  LEFT JOIN personas pt ON pt.id = d.persona_id
  WHERE m.estudiante_id = p_estudiante_id
  ORDER BY
    CASE WHEN m.anio_academico_id = v_anio_id THEN 0 ELSE 1 END,
    CASE WHEN m.estado = 'matriculado' THEN 0 ELSE 1 END,
    aa.anio DESC,
    m.creado_en DESC
  LIMIT 1;

  -- Vista: resumen
  IF v_vista IN ('resumen', 'todo') THEN
    IF v_matricula_id IS NOT NULL THEN
      SELECT jsonb_build_object(
        'total', count(*)::int,
        'presentes', count(*) FILTER (WHERE ae.estado = 'presente')::int,
        'tardanzas', count(*) FILTER (WHERE ae.estado = 'tardanza')::int,
        'faltas', count(*) FILTER (WHERE ae.estado = 'falta')::int,
        'justificadas', count(*) FILTER (WHERE ae.estado = 'falta_justificada')::int,
        'porcentajeAsistencia', CASE
          WHEN count(*) = 0 THEN 0
          ELSE ROUND(
            (count(*) FILTER (WHERE ae.estado IN ('presente', 'tardanza', 'falta_justificada'))::numeric * 100.0)
            / count(*)::numeric
          )::int
        END
      )
      INTO v_resumen_asistencia
      FROM asistencias_estudiante ae
      WHERE ae.matricula_id = v_matricula_id;

      WITH tareas_seccion AS (
        SELECT
          t.id AS tarea_id,
          e.estado AS entrega_estado,
          e.nota AS entrega_nota,
          COALESCE(e.es_tardia, false) AS es_tardia
        FROM tareas t
        INNER JOIN cursos_seccion cs ON cs.id = t.curso_seccion_id
        LEFT JOIN LATERAL (
          SELECT et.estado, et.nota, et.es_tardia
          FROM entregas_tarea et
          WHERE et.tarea_id = t.id
            AND et.matricula_id = v_matricula_id
          ORDER BY et.intento DESC
          LIMIT 1
        ) e ON true
        WHERE cs.seccion_id = v_seccion_id
          AND t.estado IN ('publicada', 'cerrada')
      )
      SELECT jsonb_build_object(
        'total', count(*)::int,
        'entregadas', count(*) FILTER (WHERE entrega_estado IN ('entregada', 'calificada'))::int,
        'calificadas', count(*) FILTER (WHERE entrega_estado = 'calificada')::int,
        'pendientes', count(*) FILTER (WHERE entrega_estado IS NULL OR entrega_estado IN ('borrador', 'en_progreso', 'devuelta'))::int,
        'tardias', count(*) FILTER (WHERE es_tardia)::int,
        'promedioNota', ROUND(AVG(entrega_nota), 1)
      )
      INTO v_resumen_tareas
      FROM tareas_seccion;

      SELECT jsonb_build_object(
        'totalIncidencias', COALESCE((
          SELECT count(*)::int FROM incidencias_conducta ic WHERE ic.matricula_id = v_matricula_id
        ), 0),
        'meritos', COALESCE((
          SELECT count(*)::int FROM incidencias_conducta ic WHERE ic.matricula_id = v_matricula_id AND ic.tipo = 'merito'
        ), 0),
        'faltas', COALESCE((
          SELECT count(*)::int FROM incidencias_conducta ic WHERE ic.matricula_id = v_matricula_id AND ic.tipo = 'falta'
        ), 0),
        'observaciones', COALESCE((
          SELECT count(*)::int FROM observaciones_estudiante oe WHERE oe.matricula_id = v_matricula_id
        ), 0)
      )
      INTO v_resumen_conducta;
    END IF;

    SELECT jsonb_build_object(
      'asistencias', COALESCE((v_resumen_asistencia->>'total')::int, 0),
      'libretas', COALESCE((
        SELECT count(*)::int
        FROM libretas l
        INNER JOIN matriculas m ON m.id = l.matricula_id
        WHERE m.estudiante_id = p_estudiante_id
          AND l.estado <> 'pendiente'
      ), 0),
      'tareas', COALESCE((v_resumen_tareas->>'total')::int, 0),
      'incidencias', COALESCE((v_resumen_conducta->>'totalIncidencias')::int, 0),
      'observaciones', COALESCE((v_resumen_conducta->>'observaciones')::int, 0),
      'matriculas', COALESCE((
        SELECT count(*)::int FROM matriculas m WHERE m.estudiante_id = p_estudiante_id
      ), 0),
      'bloquesHorario', CASE WHEN v_seccion_id IS NULL THEN 0 ELSE COALESCE((
        SELECT count(*)::int FROM horarios h WHERE h.seccion_id = v_seccion_id AND h.tipo_bloque = 'clase'
      ), 0) END,
      'cursos', CASE WHEN v_seccion_id IS NULL THEN 0 ELSE COALESCE((
        SELECT count(*)::int FROM cursos_seccion cs WHERE cs.seccion_id = v_seccion_id
      ), 0) END
    )
    INTO v_conteos;
  END IF;

  -- Vista: asistencia
  IF v_vista IN ('asistencia', 'todo') AND v_matricula_id IS NOT NULL THEN
    SELECT COALESCE(jsonb_agg(row_json), '[]'::jsonb)
    INTO v_asistencias
    FROM (
      SELECT jsonb_build_object(
        'id', ae.id,
        'fecha', to_char(ae.fecha, 'YYYY-MM-DD'),
        'estado', ae.estado,
        'cursoNombre', c.nombre,
        'cursoColor', c.color_hex,
        'justificacion', ae.justificacion,
        'registradoEn', to_char(ae.registrado_en, 'YYYY-MM-DD"T"HH24:MI:SS"Z"')
      ) AS row_json
      FROM asistencias_estudiante ae
      INNER JOIN cursos_seccion cs ON cs.id = ae.curso_seccion_id
      INNER JOIN cursos c ON c.id = cs.curso_id
      WHERE ae.matricula_id = v_matricula_id
      ORDER BY ae.fecha DESC, ae.registrado_en DESC
      LIMIT 300
    ) sub;
  END IF;

  -- Vista: academico (matrículas, libretas y tareas)
  IF v_vista IN ('academico', 'todo') THEN
    SELECT COALESCE(jsonb_agg(row_json), '[]'::jsonb)
    INTO v_matriculas
    FROM (
      SELECT jsonb_build_object(
        'id', m.id,
        'anio', aa.anio,
        'anioEstado', aa.estado,
        'codigo', m.codigo,
        'gradoNombre', g.nombre,
        'seccionNombre', s.nombre,
        'tipo', m.tipo,
        'estado', m.estado,
        'fechaMatricula', to_char(m.fecha_matricula, 'YYYY-MM-DD'),
        'esRepitente', m.es_repitente,
        'colegioProcedencia', m.colegio_procedencia
      ) AS row_json
      FROM matriculas m
      INNER JOIN anios_academicos aa ON aa.id = m.anio_academico_id
      INNER JOIN secciones s ON s.id = m.seccion_id
      INNER JOIN grados g ON g.id = s.grado_id
      WHERE m.estudiante_id = p_estudiante_id
      ORDER BY aa.anio DESC, m.creado_en DESC
    ) sub;

    SELECT COALESCE(jsonb_agg(row_json), '[]'::jsonb)
    INTO v_libretas
    FROM (
      SELECT jsonb_build_object(
        'id', l.id,
        'anio', aa.anio,
        'periodoId', p.id,
        'periodoNombre', p.nombre,
        'periodoNumero', p.numero,
        'estado', l.estado,
        'archivoUrl', COALESCE(la.archivo_url, l.archivo_url),
        'tieneContenido', (la.contenido IS NOT NULL),
        'subidoEn', CASE WHEN l.subido_en IS NOT NULL THEN to_char(l.subido_en, 'YYYY-MM-DD"T"HH24:MI:SS"Z"') ELSE NULL END,
        'vistoEn', CASE WHEN l.visto_en IS NOT NULL THEN to_char(l.visto_en, 'YYYY-MM-DD"T"HH24:MI:SS"Z"') ELSE NULL END
      ) AS row_json
      FROM libretas l
      INNER JOIN matriculas m ON m.id = l.matricula_id
      INNER JOIN anios_academicos aa ON aa.id = m.anio_academico_id
      INNER JOIN periodos_academicos p ON p.id = l.periodo_id
      LEFT JOIN libreta_archivos la ON la.libreta_id = l.id AND la.vigente = true
      WHERE m.estudiante_id = p_estudiante_id
        AND l.estado <> 'pendiente'
      ORDER BY aa.anio DESC, p.numero DESC
    ) sub;

    IF v_matricula_id IS NOT NULL AND v_seccion_id IS NOT NULL THEN
      SELECT COALESCE(jsonb_agg(row_json), '[]'::jsonb)
      INTO v_tareas
      FROM (
        SELECT jsonb_build_object(
          'id', t.id,
          'titulo', t.titulo,
          'tipo', t.tipo,
          'cursoNombre', c.nombre,
          'cursoColor', c.color_hex,
          'fechaLimite', to_char(t.fecha_limite, 'YYYY-MM-DD"T"HH24:MI:SS"Z"'),
          'puntajeMaximo', t.puntaje_maximo::numeric,
          'estadoEntrega', COALESCE(e.estado, 'pendiente'),
          'nota', e.nota::numeric,
          'esTardia', COALESCE(e.es_tardia, false),
          'entregadaEn', CASE WHEN e.entregada_en IS NOT NULL THEN to_char(e.entregada_en, 'YYYY-MM-DD"T"HH24:MI:SS"Z"') ELSE NULL END
        ) AS row_json
        FROM tareas t
        INNER JOIN cursos_seccion cs ON cs.id = t.curso_seccion_id
        INNER JOIN cursos c ON c.id = cs.curso_id
        LEFT JOIN LATERAL (
          SELECT et.estado, et.nota, et.es_tardia, et.entregada_en
          FROM entregas_tarea et
          WHERE et.tarea_id = t.id
            AND et.matricula_id = v_matricula_id
          ORDER BY et.intento DESC
          LIMIT 1
        ) e ON true
        WHERE cs.seccion_id = v_seccion_id
          AND t.estado IN ('publicada', 'cerrada')
        ORDER BY t.fecha_limite DESC
        LIMIT 100
      ) sub;
    END IF;
  END IF;

  -- Vista: conducta (incidencias + observaciones)
  IF v_vista IN ('conducta', 'todo') AND v_matricula_id IS NOT NULL THEN
    SELECT COALESCE(jsonb_agg(row_json), '[]'::jsonb)
    INTO v_incidencias
    FROM (
      SELECT jsonb_build_object(
        'id', ic.id,
        'fecha', to_char(ic.fecha, 'YYYY-MM-DD'),
        'tipo', ic.tipo,
        'categoria', ic.categoria,
        'gravedad', ic.gravedad,
        'descripcion', ic.descripcion,
        'lugar', ic.lugar,
        'medidasTomadas', ic.medidas_tomadas,
        'apoderadoNotificado', ic.apoderado_notificado,
        'periodoNombre', pa.nombre,
        'registradoPorNombre', COALESCE(
          NULLIF(TRIM(COALESCE(pr.apellido_paterno, '') || ' ' || COALESCE(pr.apellido_materno, '') || ', ' || COALESCE(pr.nombres, '')), ','),
          u.nombre_usuario
        )
      ) AS row_json
      FROM incidencias_conducta ic
      INNER JOIN periodos_academicos pa ON pa.id = ic.periodo_id
      INNER JOIN usuarios u ON u.id = ic.registrado_por_id
      LEFT JOIN personas pr ON pr.id = u.persona_id
      WHERE ic.matricula_id = v_matricula_id
      ORDER BY ic.fecha DESC, ic.creado_en DESC
      LIMIT 150
    ) sub;

    SELECT COALESCE(jsonb_agg(row_json), '[]'::jsonb)
    INTO v_observaciones
    FROM (
      SELECT jsonb_build_object(
        'id', oe.id,
        'fecha', to_char(oe.fecha, 'YYYY-MM-DD'),
        'tipo', oe.tipo,
        'observacion', oe.observacion,
        'seguimiento', oe.seguimiento,
        'derivadoA', oe.derivado_a,
        'esConfidencial', oe.es_confidencial,
        'registradoPorNombre', COALESCE(
          NULLIF(TRIM(COALESCE(pr.apellido_paterno, '') || ' ' || COALESCE(pr.apellido_materno, '') || ', ' || COALESCE(pr.nombres, '')), ','),
          u.nombre_usuario
        )
      ) AS row_json
      FROM observaciones_estudiante oe
      INNER JOIN usuarios u ON u.id = oe.registrado_por_id
      LEFT JOIN personas pr ON pr.id = u.persona_id
      WHERE oe.matricula_id = v_matricula_id
      ORDER BY oe.fecha DESC, oe.creado_en DESC
      LIMIT 150
    ) sub;
  END IF;

  -- Vista: horario semanal
  IF v_vista IN ('horario', 'todo') AND v_seccion_id IS NOT NULL THEN
    SELECT COALESCE(jsonb_agg(row_json), '[]'::jsonb)
    INTO v_horario
    FROM (
      SELECT jsonb_build_object(
        'id', h.id,
        'diaSemana', h.dia_semana,
        'horaInicio', to_char(h.hora_inicio, 'HH24:MI'),
        'horaFin', to_char(h.hora_fin, 'HH24:MI'),
        'tipoBloque', h.tipo_bloque,
        'aula', COALESCE(h.aula, s.aula),
        'cursoNombre', c.nombre,
        'cursoColor', c.color_hex,
        'docenteId', d.id,
        'docenteNombre', CASE
          WHEN pd.id IS NOT NULL THEN TRIM(pd.apellido_paterno || ' ' || pd.apellido_materno || ', ' || pd.nombres)
          ELSE NULL
        END
      ) AS row_json
      FROM horarios h
      INNER JOIN secciones s ON s.id = h.seccion_id
      LEFT JOIN cursos_seccion cs ON cs.id = h.curso_seccion_id
      LEFT JOIN cursos c ON c.id = cs.curso_id
      LEFT JOIN docentes d ON d.id = cs.docente_id
      LEFT JOIN personas pd ON pd.id = d.persona_id
      WHERE h.seccion_id = v_seccion_id
      ORDER BY h.dia_semana ASC, h.hora_inicio ASC
    ) sub;
  END IF;

  RETURN jsonb_build_object(
    'anioAcademico', v_anio_json,
    'matriculaActual', v_matricula_actual,
    'resumenAsistencia', v_resumen_asistencia,
    'resumenTareas', v_resumen_tareas,
    'resumenConducta', v_resumen_conducta,
    'conteos', v_conteos,
    'asistencias', v_asistencias,
    'matriculas', v_matriculas,
    'libretas', v_libretas,
    'tareas', v_tareas,
    'incidencias', v_incidencias,
    'observaciones', v_observaciones,
    'horario', v_horario
  );
END;
$$;
