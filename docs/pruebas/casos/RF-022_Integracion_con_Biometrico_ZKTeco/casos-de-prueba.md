# Casos de prueba — RF-022: Integración con Biométrico ZKTeco (Marcación por Huella)

**Fuente:** [`RF-022` V6](../../../requerimientos/RF-022_Integracion_con_Biometrico_ZKTeco/V6/RF-022_Integracion_con_Biometrico_ZKTeco.md) · **Total de casos:** 20

> Generados desde los escenarios Gherkin. Si el RF cambia de versión, regenerar y conservar las ejecuciones anteriores.

| ID          | HU  | Escenario                                                        | Precondición (Dado)                                                                                                               | Acción (Cuando)                                                                         | Resultado esperado (Entonces)                                                                                                                     | Capa            |
| ----------- | --- | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| CP-RF022-03 | HU1 | Asignar el código biométrico a una persona                       | que Pedro Quispe ya enroló su huella en el reloj con el ID `152`                                                                  | asigno el código biométrico `152` a Pedro en el sistema                                 | el sistema muestra "Código biométrico asignado a Pedro Quispe." y sus marcaciones del reloj se le atribuyen.                                      | Back + Front    |
| CP-RF022-04 | HU1 | Código biométrico repetido                                       | que el código `152` ya pertenece a otra persona                                                                                   | intento asignarlo a una segunda persona                                                 | el sistema muestra "Ese código biométrico ya pertenece a otra persona." y no guarda el cambio.                                                    | Back + Front    |
| CP-RF022-05 | HU1 | Poner en marcha el programa del reloj                            | que el programa SGA Biométrico está configurado con el reloj y la base de datos                                                   | lo inicio por primera vez                                                               | queda «Esperando aprobación» y no lee ni guarda marcas hasta que el administrador aprueba el equipo en Seguridad → Equipos de acceso.             | Programa + Back |
| CP-RF022-06 | HU1 | Cambiar el reloj por uno similar                                 | que el reloj se dañó y compramos otro de la línea ZKTeco                                                                          | enrolo las huellas en el reloj nuevo con los mismos ID y actualizo la IP en el programa | las marcaciones siguen atribuyéndose a cada docente y se conserva el historial anterior.                                                          | Back + Front    |
| CP-RF022-08 | HU2 | Docente marca su entrada a tiempo                                | que el turno del personal es a las 07:30 con 10 minutos de tolerancia y mi código biométrico está asignado                        | pongo el dedo en el reloj a las 07:35                                                   | el sistema registra mi entrada como `puntual` con origen `biometrico` y aparece en "Marcaciones de hoy".                                          | Back            |
| CP-RF022-09 | HU2 | Docente llega tarde                                              | el mismo turno                                                                                                                    | marco a las 07:50                                                                       | el sistema registra mi entrada como `tardanza` con 10 minutos.                                                                                    | Back            |
| CP-RF022-10 | HU2 | Docente marca dos veces la entrada                               | que ya marqué mi entrada hoy                                                                                                      | vuelvo a poner el dedo a los pocos minutos                                              | el sistema no registra una segunda entrada.                                                                                                       | Back            |
| CP-RF022-11 | HU2 | Docente marca la salida                                          | que ya marqué mi entrada hoy                                                                                                      | pongo el dedo a las 14:03                                                               | el sistema registra mi salida, sin importar si el reloj la envió como "entrada".                                                                  | Back            |
| CP-RF022-12 | HU2 | Salida anticipada                                                | que el turno del personal termina a las 15:00                                                                                     | marco mi salida a las 13:00                                                             | el sistema registra la salida como `salida_anticipada`.                                                                                           | Back            |
| CP-RF022-13 | HU2 | Marcación en día sin clases                                      | que hoy es feriado o día sin clases (`RF-005`)                                                                                    | marco en el reloj                                                                       | el sistema registra la marcación como `fuera_de_turno`.                                                                                           | Back            |
| CP-RF022-14 | HU2 | Persona que no es personal vigente                               | que un ID del reloj pertenece a una persona que no es docente ni administrativo vigente                                           | el sistema procesa su marcación                                                         | no la registra como asistencia y la marca cruda queda rechazada con su motivo.                                                                    | Back            |
| CP-RF022-15 | HU3 | El programa lee y guarda las marcaciones                         | que el programa está aprobado y el reloj en la misma red                                                                          | un docente marca en el reloj                                                            | en pocos minutos la marca queda guardada, el sistema la convierte en asistencia y aparece en "Marcaciones de hoy" con origen `biometrico`.        | Programa + Back |
| CP-RF022-16 | HU3 | Marcaciones guardadas con retraso                                | que el computador o el internet estuvieron caídos de 07:30 a 09:00 y el reloj guardó 15 marcaciones                               | el programa se recupera                                                                 | guarda las marcas pendientes y el sistema las registra con la hora en que se marcó, en orden, aplicando puntual/tardanza según esa hora.          | Programa + Back |
| CP-RF022-17 | HU3 | Marcación reenviada                                              | que el programa vuelve a guardar una marca ya recibida (mismo reloj, código y hora)                                               | la base la recibe                                                                       | no la duplica.                                                                                                                                    | Programa + Back |
| CP-RF022-18 | HU3 | Equipo sin aprobar                                               | que el administrador no ha aprobado el equipo                                                                                     | el programa intenta funcionar                                                           | no lee ni guarda marcas.                                                                                                                          | Programa        |
| CP-RF022-22 | HU4 | Marca con ID desconocido                                         | que el reloj registró una marca del ID `300` que no pertenece a nadie                                                             | el sistema procesa las marcas                                                           | la marca queda rechazada con el motivo "El código del reloj no corresponde a ninguna persona." y no se pierde.                                    | Back            |
| CP-RF022-29 | HU2 | Docente marca en el kiosko (o a mano) y luego en el reloj (v2.0) | que ya marqué mi entrada hoy a las 07:35 en el kiosko (o la registró Secretaría a mano) y la variable de minutos entre vías es 30 | a las 07:55 pongo el dedo en el reloj                                                   | el sistema no guarda la marca del reloj como salida porque coincide con mi entrada, y deja el rastro en la bitácora.                              | Back            |
| CP-RF022-30 | HU2 | Marca atrasada anterior a la entrada ya registrada (v2.0)        | que mi entrada guardada es de las 09:10 (marcada en el kiosko) y el reloj tenía guardada una marca de las 07:05                   | el programa guarda esa marca atrasada                                                   | el sistema registra mi entrada a las 07:05 y la marca de las 09:10 pasa a ser mi salida, con su resultado recalculado y el cambio en la bitácora. | Back            |

> **Casos retirados en la V3** (la app puente por HTTP ya no existe): CP-RF022-01, 02, 07 (equipo de tipo `biometrico`), 19, 20, 21 (desfase y alertas de la app/reloj), 23, 24 (bandeja de pendientes) y 25 a 28 (configuración remota y órdenes). Sus ejecuciones anteriores se conservan en el historial.

## Casos de la versión nueva (2026-11-26)

| Escenario | Verificado con | Resultado |
|---|---|---|
| La última marca es la salida (v4.0) | Mezcla M13 (base desechable, sin el aparato) | Pasa |
| Guía de marcado (v4.0) | Chrome con datos simulados | Pasa |

## Casos de la versión 5.0 (2026-11-26)

| Escenario | Verificado con | Resultado |
|---|---|---|
| Marcación en día sin clases (condición nueva para el personal) | `registrar-desde-reloj.spec.ts` | Pasa |

## Dos instancias procesando el reloj (2026-11-26)

| Comprobación | Resultado |
|---|---|
| Antes de corregir (base desechable, 8 intentos) | La asistencia se guardaba, pero la fila del reloj quedaba «rechazada» por duplicada (en los intentos revisados) |
| Después, 8 intentos | Pasa: una marcación y la fila «procesada», sin motivo (`marcaciones-vias.e2e-spec.ts`) |

Se simuló con dos llamadas simultáneas al servicio en un solo proceso, no con dos servidores desplegados.

## Casos de la versión 6.0 (2026-11-28)

| Escenario | Verificado con | Resultado |
|---|---|---|
| La salida queda fija | `registrar-desde-reloj.spec.ts` | Pasa; reemplaza CP-RF022-10b |
| Observaciones de la conciliación | `conciliacion.util.spec.ts` | Pasa |
| Conciliación de un día | Chrome, con marcas de reloj simuladas | Pasa |

| ID | HU | Escenario | Precondición (Dado) | Acción (Cuando) | Resultado esperado (Entonces) | Capa | Resultado |
|---|---|---|---|---|---|---|---|
| CP-RF022-31 | — | La salida queda fija (v6.0) | que el reloj entrega para un docente 07:59, 08:00, 09:49 y 18:10, y el rebote es de 5 minutos | el sistema las procesa en orden | la entrada es 07:59, la de 08:00 se rechaza como rebote, la salida es 09:49 y la de 18:10 se rechaza porque ya tiene entrada y salida. | Back + Front | Pasa (prueba unitaria) |
| CP-RF022-32 | — | Conciliación de un día (v6.0) | que tengo la opción «Conciliación de marcas» | elijo una fecha | veo por persona su entrada y salida con la vía, sus marcas del reloj con estado y motivo y cuántas clases firmó y se señalan: marcas del reloj sin convertir, marcas del reloj o firmas de clase sin entrada, salida faltante de un día pasado y clases sin firma de quien registró asistencia y las marcas del reloj sin personal asociado aparecen aparte, junto con la última sincronización. | Back + Front | Pasa (Chrome, reloj simulado) |

## Casos de la versión 9.0 (2026-12-06)

| ID | HU | Escenario | Precondición (Dado) | Acción (Cuando) | Resultado esperado (Entonces) | Capa | Resultado |
|---|---|---|---|---|---|---|---|
| CP-RF022-33 | HU6 | El programa envía los usuarios del reloj | que el reloj tiene 3 usuarios y el sistema ya conoce 2 de ellos y un tercero que ya no está | el programa envía la foto completa | se agrega 1, se actualizan 2, el que faltó queda «ya no está en el reloj» sin borrarse, y repetir el envío no agrega nada | Back | Pasa (prueba unitaria) |
| CP-RF022-34 | HU6 | El reloj no se pudo leer | que el programa envía una lista vacía o solo con códigos vacíos | el sistema la recibe | no marca a nadie como ausente | Back | Pasa (prueba unitaria) |
| CP-RF022-35 | HU6 | Datos del reloj con formato dudoso | que llegan códigos con espacios, repetidos o muy largos y nombres de más de 100 caracteres | el sistema los recibe | descarta los vacíos, recorta los largos y conserva el último de un código repetido | Back | Pasa (prueba unitaria) |
| CP-RF022-36 | HU6 | El nombre del reloj no coincide | que el código de un usuario es de una persona con otro nombre | consulto los usuarios del reloj | el estado es «No coincide» con su puntaje; el orden de las palabras, las tildes y los signos no influyen | Back | Pasa (prueba unitaria) |
| CP-RF022-37 | HU6 | Ver los usuarios del reloj | que el reloj ya envió sus usuarios | abro Biométrico → Usuarios del reloj | veo el resumen y la tabla con sus filtros y paginación | Back + Front | Pendiente (Chrome) |
| CP-RF022-38 | HU6 | Asignar a una persona un código del reloj | que un usuario del reloj no tiene persona | elijo la persona y confirmo | el código queda como su código biométrico y la fila muestra a la persona | Back + Front | Pendiente (Chrome) |
| CP-RF022-39 | HU6 | Elegir el código en el modal | que asigno el código a una persona | abro el modal del código | puedo elegir entre los usuarios del reloj sin persona | Front | Pendiente (Chrome) |
| CP-RF022-40 | HU6 | Personal sin código biométrico | que hay docentes o administrativos vigentes sin código | consulto la lista | veo quiénes son | Back | Pendiente (con datos reales) |


## Versión 10 — Importación mensual desde Excel (2026-12-11)

| ID | HU | Caso | Dado | Cuando | Entonces | Capa | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CP-RF022-41 | HU7 | Leer .xls y .xlsx | un Excel del reloj en cada formato | lo subo | se lee la hoja configurada con el periodo, los empleados y sus marcas | Back | Probado (unitaria y con el Excel real de octubre) |
| CP-RF022-42 | HU7 | Hoja inexistente | el archivo no tiene la hoja configurada | lo subo | error con las hojas que sí tiene; no se crea nada | Back | Probado (unitaria) |
| CP-RF022-43 | HU7 | Periodo de otro mes | el Excel es de octubre y elijo noviembre | lo subo | error de periodo distinto | Back | Pendiente |
| CP-RF022-44 | HU7 | Entrada y salida | un día con 4 marcas | veo el día | la entrada es la primera y la salida la última | Back | Probado (unitaria) |
| CP-RF022-45 | HU7 | Marca única | un día con una marca | veo el día | se clasifica por la hora; si es de salida queda «sin entrada» | Back | Probado (unitaria) |
| CP-RF022-46 | HU7 | Tardanza desde la primera sesión | primera clase 08:05 | marca 08:05 / 08:06 | puntual / 1 minuto de tardanza | Back | Probado (unitaria) |
| CP-RF022-47 | HU7 | Descuento del mes | 7 tardanzas | veo los totales | 2 días + minutos de la séptima; con una sola, solo sus minutos | Back | Probado (unitaria) |
| CP-RF022-48 | HU7 | Vincular un código | un código sin persona | lo vinculo en la vista previa | el código queda en la persona y se reconoce el mes siguiente | Back + Front | Probado en Chrome 2026-12-11 (códigos 14 y 52; se reconocen solos al re-importar) |
| CP-RF022-49 | HU7 | Confirmar sin vincular | hay códigos con marcas sin vincular | confirmo | no se permite | Back | Probado (unitaria) |
| CP-RF022-50 | HU7 | Reemplazo | el mes ya está confirmado | confirmo otra | pide confirmar el reemplazo; se conservan las justificaciones | Back | Probado (unitaria); en Chrome probado el reemplazo (002 → 003); conservación de justificaciones probada en Chrome y base 2026-12-11 |
| CP-RF022-51 | HU7 | Cerrar el mes | importación confirmada | cierra un rol de la variable / otro rol / vista simulada | solo el primero puede; el mes ya no se puede importar | Back | Probado (unitaria) |
| CP-RF022-52 | HU7 | Grilla del mes | una importación | la abro | rojo, verde y ámbar por día; al final tardanzas, minutos y descuento | Front | Probado en Chrome 2026-12-11 (rojo, verde, totales por fila) |
| CP-RF022-53 | HU7 | Programa del reloj apagado | la variable apagada | el programa llama al agente | responde «deshabilitada» | Back | Probado (unitaria) |
| CP-RF022-54 | HU7 | Menús del reloj ocultos | migración aplicada | abro el menú | no aparecen Biométrico ni Marcaciones pendientes; sí Importar asistencia | Back + Front | Pendiente (Chrome) |
| CP-RF022-55 | HU7 | Ignorar los códigos sin vincular | quedan códigos sin persona | pulso «Ignorar los que quedan sin vincular» y confirmo | quedan ignorados y se puede confirmar | Back + Front | Probado en Chrome 2026-12-11 |
| CP-RF022-56 | HU7 | Mes cerrado | el mes está cerrado | intento importar otra vez | 409 «La asistencia de este mes ya está cerrada» | Back + Front | Probado en Chrome 2026-12-11 |
| CP-RF022-57 | HU7 | Feriado o día sin clases | el calendario suspende las clases un día y el docente marca | veo la grilla | el día no se pinta ni cuenta como tardanza, aunque su horario semanal tenga clases | Back + Front | Probado (unitaria y Chrome 2026-12-11) |
| CP-RF022-58 | HU7 | Justificación al reemplazar | una tardanza justificada de la importación anterior | confirmo una nueva con reemplazo | la marcación nueva conserva la justificación y el motivo | Back | Probado (base 2026-12-11) |
| CP-RF022-59 | HU7 | Integración E2E en Chrome | importación confirmada de octubre | recorro menú, agente, importación, control diario y reporte UGEL | menús del reloj ocultos; agente .NET responde 401 «deshabilitada»; la marca importada aparece en el control diario con su tardanza y justificación; el reporte UGEL aplica «cada 3 tardanzas = 1 día». Script: `docs/pruebas/e2e-chrome/RF-022-V10-importar-asistencia.mjs` | Back + Front | Probado en Chrome 2026-12-11 (17 verificaciones) |
