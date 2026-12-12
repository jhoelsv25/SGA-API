# Casos de prueba — RF-005: Año Escolar y Calendario

**Fuente:** [`RF-005` V5](../../../requerimientos/RF-005_Anio_Escolar_y_Calendario/V5/RF-005_Anio_Escolar_y_Calendario.md) · **Total de casos:** 30

> Generados desde los escenarios Gherkin. Si el RF cambia de versión, regenerar y conservar las ejecuciones anteriores.

| ID | HU | Escenario | Precondición (Dado) | Acción (Cuando) | Resultado esperado (Entonces) | Capa |
|---|---|---|---|---|---|---|
| CP-RF005-01 | HU1 | Crear el año escolar | que no existe el año 2027 | lo creo del 01/03/2027 al 19/12/2027, completo las fechas de los bimestres I al IV y guardo | el sistema crea el año en estado `planificado` con sus 4 bimestres en `planificado`. | Back + Front |
| CP-RF005-02 | HU1 | Año repetido | que ya existe el año 2027 | intento crearlo de nuevo | el sistema bloquea el guardado y muestra "Ya existe el año escolar 2027." | Back + Front |
| CP-RF005-03 | HU1 | Fechas invertidas | que estoy registrando un año o un bimestre | la fecha de fin es anterior o igual a la de inicio | el sistema impide guardar y muestra "La fecha de fin debe ser posterior a la fecha de inicio." | Back + Front |
| CP-RF005-04 | HU1 | Bimestre fuera del año | que el año va del 01/03/2027 al 19/12/2027 | el bimestre IV termina el 22/12/2027 | el sistema impide guardar y muestra "Las fechas del bimestre deben estar dentro del año escolar." | Back + Front |
| CP-RF005-05 | HU1 | Bimestres superpuestos | que el bimestre I termina el 09/05/2027 | el bimestre II empieza el 05/05/2027 | el sistema impide guardar y muestra "El bimestre no puede empezar antes de que termine el anterior." | Back + Front |
| CP-RF005-06 | HU1 | Iniciar el año | que el año 2027 está `planificado` con sus 4 bimestres y no hay otro año en curso | presiono "Iniciar año" y confirmo | el año pasa a `en_curso` · el sistema lo usa por defecto en todas las pantallas. | Back + Front |
| CP-RF005-07 | HU1 | Iniciar el año sin bimestres completos | que al año le falta la fecha de un bimestre | presiono "Iniciar año" | el sistema bloquea la acción y muestra "Complete las fechas de los 4 bimestres antes de iniciar el año." | Back + Front |
| CP-RF005-08 | HU1 | Otro año en curso | que el año 2026 sigue `en_curso` | intento iniciar el año 2027 | el sistema bloquea la acción y muestra "Ya hay un año escolar en curso. Ciérrelo antes de iniciar otro." | Back + Front |
| CP-RF005-09 | HU1 | Iniciar y cerrar bimestres en orden | que el bimestre I está `cerrado` y el II `planificado` | presiono "Iniciar" en el bimestre II | el bimestre II pasa a `en_curso`. | Back + Front |
| CP-RF005-10 | HU1 | Bimestre fuera de orden | que el bimestre II sigue `en_curso` | intento iniciar el bimestre III | el sistema bloquea la acción y muestra "Debe cerrar el bimestre anterior antes de iniciar este." | Back + Front |
| CP-RF005-11 | HU1 | Cerrar un bimestre | que el bimestre I está `en_curso` | presiono "Cerrar bimestre" y confirmo | el bimestre pasa a `cerrado` · ya no se pueden registrar ni modificar sesiones de clase ni ausencias de sus fechas. | Back + Front |
| CP-RF005-12 | HU1 | Cerrar el año con bimestres abiertos | que el bimestre IV sigue `en_curso` | intento cerrar el año | el sistema bloquea la acción y muestra "No se puede cerrar el año: hay bimestres sin cerrar." | Back + Front |
| CP-RF005-13 | HU1 | Reabrir un año cerrado | que el año 2026 está `cerrado` | presiono "Reabrir", indico el motivo "Corrección de libretas" y la fecha límite 15/01/2027, y confirmo | el año pasa a `reabierto` hasta esa fecha y la reapertura queda en la bitácora. | Back + Front |
| CP-RF005-14 | HU1 | Reapertura sin motivo | que estoy reabriendo un año | confirmo sin motivo o sin fecha límite | el sistema impide la acción y muestra "Indique el motivo y la fecha límite de la reapertura." | Back + Front |
| CP-RF005-15 | HU1 | Vence la reapertura | que el año 2026 está `reabierto` hasta el 15/01/2027 | llega el 16/01/2027 | el sistema lo vuelve a `cerrado` automáticamente. | Back + Front |
| CP-RF005-16 | HU2 | Registrar un feriado | que el año 2027 está en curso | registro "Fiestas Patrias", tipo `feriado`, del 28/07/2027 al 29/07/2027, y guardo | el sistema guarda el evento marcado como "Suspende clases" · en esas fechas no se generan sesiones de clase. | Back + Front |
| CP-RF005-17 | HU2 | Actividad que no suspende clases | que estoy registrando un evento | registro "Reunión de padres", tipo `reunion`, sin marcar "Suspende clases" | el sistema guarda el evento y las sesiones de ese día se generan con normalidad. | Back + Front |
| CP-RF005-18 | HU2 | Suspensión registrada después | que el 10/06/2027 ya tiene sesiones generadas, algunas firmadas | registro una suspensión para el 10/06/2027 | el sistema elimina las sesiones pendientes de esa fecha, conserva las firmadas y muestra "Se eliminaron las sesiones pendientes de esas fechas. Las sesiones ya firmadas se conservan." | Back + Front |
| CP-RF005-19 | HU2 | Fechas del evento invertidas | que estoy registrando un evento | la fecha de fin es anterior a la de inicio | el sistema impide guardar y muestra "La fecha de fin debe ser posterior a la fecha de inicio." | Back + Front |
| CP-RF005-20 | HU2 | Ver el calendario | que soy cualquier usuario del sistema | abro "Calendario" | el sistema muestra los eventos del año en curso en vista mensual, con los días sin clases resaltados. | Back + Front |
| CP-RF005-21 | HU2 | Usuario sin permiso para registrar | que mi perfil no tiene el permiso `calendario.registrar` | abro "Calendario" | puedo ver los eventos, pero el sistema no me ofrece registrar, editar ni eliminar. | Back + Front |

## Casos de la versión 2.0 (2026-11-26)

| Escenario | Verificado con | Resultado |
|---|---|---|
| Semana de gestión sin clases en la que el personal trabaja | e2e (reporte) y `control-diario.service.spec.ts`; que no genere sesiones usa la regla ya existente | Pasa |
| Solo aplica a eventos que suspenden clases | Chrome con datos simulados (se oculta); la API lo fuerza a falso, revisado en el código | Pasa en pantalla; API sin prueba propia |
| Feriado dentro de una semana de gestión | e2e | Pasa |

## Corrección del permiso del calendario (2026-11-26)

La opción de menú `/admin/calendario` no existía y solo el Administrador podía registrar eventos. Corregido en la carga inicial y en la migración `0039_menu_calendario` (Administrador y Director).

| Comprobación | Resultado |
|---|---|
| Antes de la migración, Director intenta crear un evento (Supabase de pruebas) | 403 (fallo reproducido) |
| Después, Director crea, edita y quita un evento por la API | Pasa (201, 200, 200) |
| Director en la web: ve la opción en el menú, el botón «Registrar evento» y el formulario | Pasa |
| Secretaria, sin la opción asignada, intenta crear | 403, como corresponde |
| Base vacía: migraciones y carga inicial dos veces | Pasa; una sola opción, con Administrador y Director |

No se probó darle la opción a otro rol desde Roles y Permisos.

## Casos nuevos de la versión 3.0 (2026-11-28)

| ID | HU | Escenario | Precondición (Dado) | Acción (Cuando) | Resultado esperado (Entonces) | Capa | Resultado |
|---|---|---|---|---|---|---|---|
| CP-RF005-22 | HU2 | Agregar un evento desde un día del calendario (v3.0) | que tengo permiso para registrar eventos | presiono el botón "+" de un día del mes | se abre el formulario con esa fecha; sin permiso el botón no aparece. | Front | Pasa (navegador; sin permiso con rol simulado) |

## Casos de la versión 4.0 (2026-11-28)

| Escenario | Verificado con | Resultado |
|---|---|---|
| Rutas protegidas y revisión de fecha, rango o dato | `cierre-bimestre.spec.ts` | Pasa |
| Solo el Director autoriza; plazo, estado y duplicado | `cierre-bimestre.spec.ts` | Pasa |
| Bloqueo, autorización, retiro y vencimiento en la base de pruebas | Prueba temporal con transacción revertida | Pasa |
| Pantalla «Bimestres cerrados»: autorizar, escribir, retirar y rechazar | Chrome y API (marca manual y reloj) | Pasa; el rechazo en los demás módulos se comprobó solo con pruebas |

| ID | HU | Escenario | Precondición (Dado) | Acción (Cuando) | Resultado esperado (Entonces) | Capa | Resultado |
|---|---|---|---|---|---|---|---|
| CP-RF005-23 | — | Modificar sin autorización (v4.0) | que el I Bimestre está cerrado | se intenta registrar o corregir un dato de una de sus fechas | el sistema lo rechaza y no cambia nada. | Back + Front | Pasa (API, base de pruebas) |
| CP-RF005-24 | — | El Director autoriza (v4.0) | que soy Director y el I Bimestre está cerrado | autorizo cambios con un motivo y una fecha límite | cada rol puede modificar en ese bimestre lo que ya podía, hasta esa fecha inclusive, y la autorización queda en la bitácora. | Back + Front | Pasa (Chrome y API) |
| CP-RF005-25 | — | La autorización vence (v4.0) | una autorización cuya fecha límite ya pasó | se intenta modificar un dato del bimestre | el sistema lo rechaza. | Back + Front | Pasa (API; fecha límite vencida a propósito en la base de pruebas) |
| CP-RF005-26 | — | Retirar la autorización (v4.0) | una autorización vigente | el Director la retira | el bimestre vuelve a quedar bloqueado de inmediato. | Back + Front | Pasa (Chrome) |
| CP-RF005-27 | — | Solo el Director autoriza (v4.0) | que soy Administrador | abro «Bimestres cerrados» | veo las autorizaciones y no puedo otorgarlas ni retirarlas. | Back + Front | Pasa (prueba unitaria) |
| CP-RF005-28 | — | Marca atrasada del reloj (v4.0) | una marca del reloj de un día pasado de un bimestre cerrado | se sincroniza | queda pendiente, y se convierte en la siguiente sincronización con autorización vigente. | Back + Front | Pasa (reloj simulado) |


## Casos de la versión 5.0 (2026-12-11)

| ID | Escenario | Precondición | Acción | Resultado esperado | Verificación |
|---|---|---|---|---|---|
| CP-RF005-29 | Feriado registrado después de cerrar las sesiones | Hay sesiones firmadas y sesiones «No cumplida» sin firma | Se registra un feriado para la fecha | El cómputo omite las sesiones sin firma del año del feriado y conserva las firmadas | Prueba del filtro con datos simulados. Pendiente comprobar los reportes completos en un entorno de pruebas. |
| CP-RF005-30 | Cambiar una suspensión laboral a feriado | El evento tiene marcada la opción «El personal trabaja» | Se selecciona «Feriado» y se guarda | Se desactiva la opción en el formulario y el servidor guarda el feriado sin obligación de asistencia | Pruebas de servicio y verificación de tipos. Pendiente revisión en navegador. |
