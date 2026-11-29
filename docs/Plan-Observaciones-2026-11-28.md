# Plan de corrección de observaciones — 2026-11-28

Fuente: «corregir las obseviaon en sga.pdf» (13 páginas). La numeración respeta la del documento;
el 18 aparece dos veces (18a y 18b).

**Estado:** aprobado el 2026-11-28 con las respuestas de abajo. Fase 1 programada y revisada en Google Chrome el 2026-11-28 (rama `fix/observaciones-fase-1`). Por probar con datos reales: aviso de permiso de la cámara (1) y carga de libretas con un bimestre programado (11). Fase 2 (obs. 4, 5 y 6) programada y revisada en Google Chrome el 2026-11-28: `RF-024` V3 y migración 0050 aplicada en la base de pruebas. Fase 5 (obs. 10, 21 y 22) programada y revisada en Google Chrome el 2026-11-28: `RF-026` V1 y migración 0051 aplicada en la base de pruebas.

Tamaño: **S** menos de medio día · **M** uno o dos días · **L** más de dos días (referencial).

## Observaciones

| N.º | Pantalla | Qué se pide | Qué se encontró en el código | Propuesta | Tam. |
| --- | --- | --- | --- | --- | --- |
| 1 | Sesiones de hoy · ausencia | «Tomar foto» debe abrir la cámara y pedir permiso | Usa `capture="environment"`: solo abre la cámara en celular; en PC abre archivos | Ventana de cámara (permiso, vista previa, capturar, repetir) | S |
| 2 | Sesiones de hoy | Paginación y mejor tabla | 154 filas en una lista; las acciones quedan cortadas | Paginación, filtros y acciones en un menú por fila | M |
| 3 | Word de la sesión | Firmas sin bordes negros y con espacio para firmar | **Error de la versión 2.0:** se quitó el borde de las celdas, no el de la tabla | Tabla sin bordes y más alto para firmar | S |
| 4 | Editor de sesión | Avance arriba; botones claros «Guardar borrador» y «Publicar»; no quitar espacio | La barra está abajo y fija | Barra delgada arriba, botón «Publicar para seguimiento», menú lateral plegado | M |
| 5 | Word/PDF · anexo | El instrumento debe estar como en la plantilla | Faltan «Finalidad» y la descripción de cada indicador; solo hay lista de cotejo | Campos nuevos para finalidad y descripción; colores de la plantilla (ver P5) | M |
| 6 | Editor y documento | Filas compactas, letra uniforme, más ancho, colores como el modelo | La hoja usa tamaños distintos y márgenes anchos | Tamaño único, menos relleno, márgenes angostos, mismo estilo en editor, Word y PDF | M |
| 7 | Mis sesiones · justificar | Subir archivo (PDF, imagen, Word) de menos de 10 MB, además del enlace | Solo acepta enlace obligatorio | Archivo o enlace; al menos uno cuando el motivo exige documento | M |
| 8 | Sesiones de hoy | Que el encargado firme cuando el kiosko no funciona | Solo existe la firma por kiosko, la del docente y el reemplazo | Firma de contingencia por rol habilitado en variable, con motivo y bitácora (ver P4) | M |
| 9 | Justificaciones | Historial por fechas: fecha, hora, quién aprobó y con qué rol | La pantalla muestra solo lo pendiente | Pestaña «Historial» con filtros y exportación; guardar el rol con el que resolvió | M |
| 10, 21 | Todo el sistema | Tablas tipo administrables, con baja lógica y vigencia | Varias listas están fijas en el código | Módulo «Tablas del sistema» (ver lista abajo) | L |
| 11 | Libretas | Subir una o varias; fase de validación y fase de proceso; botón claro; «no me deja subir» | Existe «Revisar carga»; falta reproducir el fallo | Reproducir y corregir; dos pasos visibles con botón «Elegir PDF» y resultado por archivo | M |
| 12 | Asistencia por sección y por clase | Registro como el Excel del colegio | Hoy son tarjetas y totales | Cuadrícula alumnos × días por mes: ✓, ✗, T, totales, porcentaje y leyenda; exportación | L |
| 13 | Aula virtual | Las pestañas se suben al desplazar | Falta reproducir | Corregir la barra de pestañas fija | S |
| 14 | Configuración | Una sección «Kiosko y sesiones» con todo; las demás opciones sin duplicados | Opciones repartidas en varios menús | Sección nueva: kioskos, aprobación, relojes, sincronización, accesos y credenciales, formas de marcado y conciliación; retirar «Cambiar PIN» de las listas | M |
| 15 | Calendario escolar | Botón «+» en cada día | Solo «Registrar evento» | «+» por día con la fecha ya puesta | S |
| 16 | Encabezado | El perfil arriba a la derecha, como antes | Está al pie del menú lateral | Volverlo al encabezado | S |
| 17 | Aprobar kioskos | Nombres simples y ordenados en vez del código aleatorio | `KSK-XXXX-XXXX` es el código de verificación | Nombre correlativo al aprobar; el código se conserva para comparar (ver P6) | S |
| 18a | Aprobar kioskos | Botón de refrescar | No existe | Botón «Actualizar» y recarga automática | S |
| 18b | Kiosko | Ver nombre y función, con icono y estilo distinto por tipo | Solo una etiqueta pequeña | Franja de color e icono grande: sesiones, asistencia del personal, estudiantes | S |
| 19 | Kiosko y sesiones | Conciliar las 3 vías de marcado, resolver conflictos y seguir la sincronización ZKTeco | Hay «Marcaciones pendientes», «Última sincronización» y control diario, por separado | Pantalla «Conciliación»: marcas por persona y día según vía, conflictos, corrección con motivo y estado de sincronización | L |
| 20 | Marcado en kioskos | Un mismo código para asistencia y firma; formas configurables (código, DNI, QR) por grupo; carácter de confirmación; voz por kiosko | PIN de 4 dígitos por credencial | Configuración por grupo y por kiosko (ver P1 a P3) | L |
| 22 | Administración | «Falta agregar esas opciones de administración» | — | Se entiende como las pantallas de los puntos 10, 19 y 20 (ver P8) | — |

## Listas candidatas a «Tablas del sistema» (10 y 21)

| Lista | Hoy | Observación |
| --- | --- | --- |
| Motivos de justificación | Fija en código | Algunos tienen reglas (documento, tope anual) |
| Motivos de ausencia del aula | Fija en código | |
| Tipos de evento del calendario | Fija en código | Algunos suspenden clases |
| Tipos de observación del estudiante y gravedad de faltas | Fija en código | |
| Parentescos y grados de instrucción | Fija en código | |
| Condiciones del docente | Fija en código | La usa el reporte a la UGEL |
| Instrumentos de evaluación, tipos de material, momentos, niveles de logro | Ya en base de datos | Falta pantalla para administrar |
| Competencias, capacidades, enfoques y valores | Ya en base de datos | La pantalla actual no permite todo (alta y baja) |
| Cargos | Ya administrable | Reunirlo en la misma sección |

No se propone volver editables los estados internos (borrador, aprobado, anulado), los tipos de
marca ni los códigos de la UGEL: el sistema y la norma dependen de ellos.

Regla común: cada valor tiene nombre, orden, vigencia (desde y hasta) y activo. No se borra: se da
de baja y lo ya registrado se conserva.

## Orden propuesto

| Fase | Contenido | Puntos |
| --- | --- | --- |
| 1 | Errores y mejoras rápidas | 3, 1, 13, 11, 16, 15, 18a, 18b, 17 |
| 2 | Sesión de aprendizaje | 6, 4, 5 |
| 3 | Seguimiento docente | 2, 7, 9, 8 |
| 4 | Kiosko y sesiones | 14, 20, 19 |
| 5 | Tablas del sistema | 10, 21, 22 |
| 6 | Registro de asistencia tipo Excel | 12 |

Cada fase: rama propia, nueva versión del RF afectado, pruebas y backlog. Las migraciones se aplican
a la base compartida solo con confirmación.

## Decisiones (respuestas del 2026-11-28)

| N.º | Decisión |
| --- | --- |
| P1, P2 | El marcado usa **dos partes**. Primera: código de **3 o 4** caracteres; segunda (verificación): **1 o 2** caracteres, obligatoria. Ambas longitudes se configuran desde el menú. La verificación admite cualquier carácter (letra, número, punto u otro); por ejemplo, letras del primer apellido o del nombre. Flujo: al digitar el código se muestran los datos y la voz dice el nombre completo; al digitar la verificación la voz confirma «sesión marcada» (o asistencia). El mismo código sirve para asistencia y sesiones |
| P3 | Estudiantes: QR del carné; DNI solo si se activa en la configuración |
| P4 | La firma de contingencia la hacen los roles indicados en una variable |
| P5 | La lista de cotejo solo se imprime; «Finalidad» y la descripción de indicadores las escribe el docente |
| P6 | Kioskos «Kiosko 1, 2, 3», editables |
| P7 | Administran las tablas Administrador y Director; los roles con acceso se configuran por menú y variable |
| P8 | Las tablas tipo deben existir como opciones de menú dentro de una misma sección |

### Por resolver antes de la fase 4

- Un código de 3 caracteres con verificación de 1 sigue siendo adivinable: hace falta bloqueo por intentos.
- Definir quién asigna el código y la verificación, y cómo se sustituyen los PIN de 4 dígitos actuales.
