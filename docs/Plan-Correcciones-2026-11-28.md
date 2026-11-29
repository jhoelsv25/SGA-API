# Correcciones del seguimiento docente — decisiones del 2026-11-28

Respuestas del responsable a las dudas del recorrido. Primero se corrige y después se hace la prueba E2E.
Registro de errores: [pruebas/observaciones-e2e/2026-11-28](pruebas/observaciones-e2e/2026-11-28/OBSERVACIONES.md).

| N.º | Tema | Decisión (palabras del responsable, resumidas) |
| --- | --- | --- |
| 1 | Alcance | Todo: también paginación de «Sesiones de hoy» (obs. 2), firma de contingencia (obs. 8) y conciliación de marcas (obs. 19) |
| 2 | Reglas que faltan de la RSG 326-2017 y otros pendientes | Anotarlos en un menú nuevo **temporal**: lista de pendientes y de quién depende cada uno, guardada en una tabla temporal en Supabase, con migración |
| 3 | Horas adelantadas (OBS-19) | Corregir |
| 4 | Ausencia después de la salida (OBS-20) | Solo entre la firma de ingreso y la de salida. Además: revisar que, al cerrar el bimestre, nadie pueda editar ni modificar datos sin autorización previa del Director |
| 5 | Entrada olvidada | El Director o Subdirector puede registrarla con sustento, visible en la auditoría |
| 6 | PIN errado | Bloquear a los 5 intentos; Soporte TI lo restablece o se espera 5 minutos. Si vuelve a intentar, el kiosko avisa **en voz alta** cuánto falta. Si lo que intenta registrar (reloj o kiosko, asistencia o sesión) ya está marcado en el turno, avisa en voz alta que ya marcó |
| 7 | Pantallas sin permiso | Una sola pantalla de «Acceso no permitido» |
| 8 | Reemitir un carné | Conservar el PIN |
| 9 | Valores | Se mantienen 60 s (doble lectura) y 30 min (entre vías). Además, solo se permite marcar una vez por turno cuando la marca corresponde a turnos |

## Aclaraciones respondidas (2026-11-28)

| Tema | Decisión |
| --- | --- |
| Autorización del Director con bimestre cerrado | **Permiso con plazo:** el Director abre el bimestre cerrado con motivo y fecha límite. Mientras dure, cada rol edita lo que ya podía; vence solo y queda en la bitácora |
| Qué se bloquea al cerrar | **Todo menos las libretas:** asistencia, marcaciones, sesiones, planificación, ausencias, justificaciones, observaciones de aula, conducta, aula virtual y calendario |
| Una vez por turno | **Salida fija:** una entrada y una salida; otra marca no cambia nada y se avisa «ya marcó en este turno». Los errores se corrigen a mano |
| Ausencia en sesión sin firmas (`RF-012` V5) | **Sí**, dentro del horario de la clase |

## Orden de trabajo

| Paso | Contenido | Estado |
| --- | --- | --- |
| 1 | OBS-16 (conexiones) y año vacío en indicadores | Hecho y comprobado con ráfaga; sin commit |
| 2 | Menú temporal «Pendientes» con tabla y migración | Hecho y revisado en Chrome |
| 3 | OBS-19, OBS-20, PIN al reemitir, acceso no permitido, OBS-21 | Hecho y revisado en Chrome (la reemisión de carné, solo con pruebas y API) |
| 4 | Bloqueo por PIN y avisos de voz | Hecho y revisado en Chrome |
| 5 | Entrada olvidada con sustento y salida fija | Hecho (migración 0044) y revisado en Chrome |
| 6 | Bloqueo de bimestre cerrado con autorización | Hecho (`RF-005` V4, migración 0044 aplicada); revisado en Chrome; falta confirmar la excepción de `RF-023` (P-102) |
| 7 | OBS-05, 404 del kiosko, prueba intermitente OBS-14 | OBS-05 corregido, límite de pruebas subido; el 404 no se reprodujo |
| 8 | Obs. 2, 8 y 19 | Hecho (migraciones 0045 y 0046) y revisado en Chrome |
| 9 | Versiones de los RF afectados, backlog, migraciones en Supabase y prueba E2E | Hecho el 2026-11-28 (0042 a 0049 aplicadas); ver «Sin probar» en el registro |

Las reglas nuevas se registran como una versión nueva del RF afectado antes de programarlas.
