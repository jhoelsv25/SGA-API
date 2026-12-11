# RF-022: Integración con Biométrico ZKTeco — Importación mensual de asistencia desde Excel

**Proyecto:** SGA Colegio — Sistema de Gestión Académica
**Módulo:** Asistencia — Marcación del personal
**Versión:** 10.0
**Fecha:** actualización v10.0: 2026-12-11 (reunión del 2026-12-11)
**BA responsable:** Hever Lima
**Prioridad:** Alta | **Complejidad:** Alta | **Esfuerzo estimado:** Por estimar
**Prerrequisitos:** `RF-003` (bitácora), `RF-004` (turnos), `RF-005` (calendario), `RF-007` (personas y códigos), `RF-009`/`RF-011` (horario y sesiones del docente), `RF-010` (marcaciones) y la variable `asistencia.tardanzas_para_inasistencia`.

> **Qué cambia respecto de la versión 9.0:** la asistencia del personal **ya no llega por el programa del reloj (.NET)**. Soporte TI exporta cada mes el Excel del reloj y lo **importa en el sistema**. La plataforma no conoce la configuración del reloj; solo recibe el archivo. Lo de las versiones 1 a 9 (agente, sincronización, usuarios del reloj, marcas rechazadas, conciliación) **se conserva en el código pero queda apagado y oculto**, para reactivarlo si hace falta.

## Alcance

1. **Apagar el programa del reloj.** La variable `biometrico.agente_habilitado` (booleano, **falso** de fábrica) controla los endpoints `/api/biometrico/agente/*`: apagada, responden «La sincronización con el programa del reloj está deshabilitada.» aunque la clave sea correcta. Las opciones de menú «Marcaciones pendientes» y «Biométricos» y las pantallas Biométrico (equipos, horas, última sincronización, usuarios del reloj, marcas rechazadas) quedan ocultas. No se borra código ni tablas.
2. **Opción «Importar asistencia»** (Asistencia, para Soporte TI, Administrador y Director).
3. **Lectura del Excel.** Acepta `.xls` y `.xlsx` (hasta 10 MB; se valida el contenido, no solo la extensión). Lee **solo la hoja** cuyo nombre indica la variable `asistencia.excel_nombre_hoja` (de fábrica «Attendance Record»; no distingue mayúsculas). El formato del reloj se lee tal cual: periodo en «Made Date:», encabezado `Employee ID | Name | Department | 1 … 31` y las horas de cada día en una celda.

## Escenarios (Gherkin)

**Escenario 1 — Subir el Excel de un mes**
> **Dado** que Soporte TI elige el mes y sube el Excel del reloj
> **Cuando** se lee el archivo
> **Entonces** se crea una importación en **borrador** con código `ASIST-AAAA-MM-NNN` (consecutivo por mes), se guarda el archivo y se muestra **todo lo que trae**, sin descartar nada, en una grilla del mes: personas en filas, días en columnas, entrada arriba y salida abajo

**Escenario 2 — Hoja o periodo incorrectos**
> **Dado** que el archivo no tiene la hoja configurada, no trae el periodo o el periodo abarca más de un mes o es de otro mes que el elegido
> **Entonces** se muestra el error y no se crea nada (si falta la hoja, se listan las hojas que sí tiene el archivo)

**Escenario 3 — Entrada y salida**
> **Dado** un día con marcas
> **Entonces** la **primera marca es la entrada** y la **última es la salida**; las marcas pegadas a la anterior (menos que `biometrico.minutos_antirrebote`) se toman como el mismo toque. Con **una sola marca** se decide por la hora: si queda antes del punto medio entre el inicio y el fin de su jornada (o antes de las 12:00 sin horario) es entrada; si no, es salida y el día queda **sin entrada** (ámbar)

**Escenario 4 — Tardanza desde la primera sesión del día**
> **Dado** un docente con clases ese día
> **Cuando** su entrada es posterior al **inicio de su primera sesión del día**
> **Entonces** hay tardanza, contada **en minutos** (sin segundos): clase 08:05 y marca 08:06 es 1 minuto; clase 11:00 y marca 11:01 es 1 minuto. Solo cuenta la primera sesión del día. La tolerancia sale de `asistencia.excel_tolerancia_tardanza_min` (de fábrica 0: desde el primer minuto)
> **Y** el administrativo se mide contra la entrada de su turno (RF-004)
> **Y** si no hay con qué medir (docente sin clases ese día, o día que el calendario suspende las clases) se ven las marcas pero no hay tardanza

**Escenario 5 — Colores**
> **Entonces** la celda con al menos 1 minuto de tardanza va en **rojo**, la puntual o anticipada en **verde**, la que no tiene entrada en **ámbar** y la que no se puede medir, en gris

**Escenario 6 — Tardanzas y descuento del mes**
> **Entonces** al final de cada fila se muestran **cuántas tardanzas**, **cuántos minutos** suman y el **descuento**: cada 3 tardanzas (`asistencia.tardanzas_para_inasistencia`) son **1 día**, y las que sobran se descuentan **por sus minutos**. Con 7 tardanzas: 2 días y la séptima por sus minutos. Con una sola tardanza en el mes: solo sus minutos. Las que forman el grupo son las primeras del mes; las que sobran, las últimas (P-123)

**Escenario 7 — Reconocer y corregir los códigos**
> **Dado** que cada fila del Excel trae el `Employee ID` del reloj
> **Entonces** el sistema lo reconoce con el código biométrico de la persona y lo muestra vinculado; el que no reconoce (códigos de texto sin nombre, repetidos o desconocidos) queda **sin vincular**
> **Cuando** Soporte TI hace clic en él y busca a la persona (DNI o nombre)
> **Entonces** se vincula y el código **se guarda en la persona**, así que los meses siguientes se reconoce solo; también puede **ignorarlo**. No se puede confirmar con códigos con marcas sin vincular; el botón **«Ignorar los que quedan sin vincular»** (con confirmación) los ignora de una vez. Un código vinculado a un estudiante o a una persona que no es personal vigente se ignora con ese motivo

**Escenario 8 — Corregir las marcas de un día**
> **Dado** una importación en borrador
> **Cuando** se hace clic en una celda y se escriben las horas del día
> **Entonces** se recalcula la tardanza y el descuento y la corrección queda en la bitácora; no se modifica el archivo original

**Escenario 9 — Confirmar**
> **Cuando** Soporte TI confirma la importación
> **Entonces** se generan las marcaciones de entrada y salida (origen biométrico, con turno, resultado y minutos de tardanza) ligadas a la importación y quedan para el reporte de la UGEL (RF-025) y el control diario (RF-010)

**Escenario 10 — Importar de nuevo el mismo mes**
> **Dado** que el mes ya tiene una importación confirmada
> **Cuando** se confirma otra
> **Entonces** el sistema avisa y pide confirmar el **reemplazo**; al reemplazar, la anterior queda «reemplazada», se borran sus marcaciones y se crean las nuevas **conservando las justificaciones** ya hechas sobre la misma persona, día y tipo. Un mes cerrado no se reemplaza

**Escenario 11 — Cerrar la asistencia del mes**
> **Dado** una importación confirmada
> **Cuando** un usuario con un rol de la variable `asistencia.roles_cerrar_mes` (de fábrica Director y Administrador; no vale desde la vista simulada) pulsa **«Cerrar asistencia de este mes»**
> **Entonces** el mes queda cerrado: no se puede importar, confirmar ni cambiar; el botón solo lo ve quien tiene el rol

## Datos y reglas técnicas

- Tabla `importaciones_asistencia` (código, periodo, estado `borrador | confirmada | cerrada | reemplazada`, archivo, hoja, `datos` con lo leído, vínculos y correcciones, auditoría de quién creó, confirmó y cerró). Columna `marcaciones.importacion_id`. Migración `0069`.
- Variables: `asistencia.excel_nombre_hoja`, `asistencia.excel_tolerancia_tardanza_min`, `asistencia.roles_cerrar_mes`, `biometrico.agente_habilitado`.
- Endpoints (`/api/importacion-asistencia`, menú «Importar asistencia»): `GET` (lista), `POST` (subir), `GET :id`, `PATCH :id/vinculo`, `PATCH :id/marcas`, `POST :id/confirmar`, `POST :id/cerrar`, `DELETE :id` (descartar borrador), `GET personas`, `GET cierre-disponible`.
- Excel real de prueba (octubre 2026): 83 empleados, 936 días con marcas, 14 códigos de texto.

## Pendientes

P-123 a P-127 (ver `PENDIENTES.md`).
