# RF-005: Año Escolar y Calendario

**Proyecto:** SGA Colegio — Sistema de Gestión Académica
**Módulo:** Portal Web — Estructura académica
**Versión:** 5.0
**Fecha:** actualización v5.0: 2026-12-11 · actualización v4.0: 2026-11-28 · actualización v3.0: 2026-11-28 · actualización v2.0: 2026-11-26
**BA responsable:** Hever Lima
**Prioridad:** Alta | **Complejidad:** Media | **Esfuerzo estimado:** 8 hh (IA Agéntica)
**Prerrequisitos:** `RF-002` (permisos de Administrador y Director).

> **Cambios de la versión 5.0 sobre la 4.0 (2026-12-11)**
>
> - Al crear cada año académico se elige entre cuatro bimestres y tres trimestres. Los años bimestrales existentes conservan sus periodos.
> - El año se inicia con todas las fechas y se cierra cuando se completan todos los periodos del esquema seleccionado.

> **Cambios de la versión 4.0 sobre la 3.0 (decisiones del responsable, 2026-11-28):**
>
> - Con un **bimestre cerrado** nadie modifica sus datos sin **autorización previa del Director**, con motivo y fecha límite. Se bloquea todo menos las libretas.
> - Pantalla nueva «Bimestres cerrados» (Director y Administrador la ven; solo el Director autoriza o retira).

> **Cambios de la versión 3.0 sobre la 2.0 (observaciones del responsable, 2026-11-28):**
>
> - Cada día del calendario tiene un botón «+» para registrar un evento en esa fecha.

> **Cambios de la versión 2.0 sobre la 1.0 (aprobado por el responsable, 2026-11-26):**
>
> - Un evento que suspende clases puede indicar **«El personal trabaja»**: separa los días sin clases de los días no laborables para docentes y auxiliares. Sustento: RM 239-2025-MINEDU (semanas de gestión, presenciales o virtuales, dentro de la jornada laboral).

## Consideraciones y supuestos de negocio

- **Propósito.** Definir el año escolar, sus periodos académicos y los días sin clases. Todo lo demás depende de esto: las sesiones de clase (`RF-011`), las libretas (`RF-014`), el consolidado docente (`RF-013`) y los indicadores (`RF-020`) usan los periodos del año.
- **Año escolar.** Se identifica por su año (por ejemplo, 2027), con fecha de inicio, fecha de fin (posterior al inicio) y, opcionalmente, su denominación oficial ("Año del…"). No puede haber dos años escolares con el mismo número.
- **Cuatro bimestres.** Al crear el año, el sistema propone los bimestres **I, II, III y IV** para completar sus fechas. Reglas:
  - Cada bimestre tiene fecha de inicio y de fin, con el fin posterior al inicio.
  - Todos quedan dentro de las fechas del año escolar.
  - Son consecutivos y no se superponen: el II empieza después de que termina el I, y así sucesivamente. Entre bimestres puede haber días de vacaciones.
  - Un año escolar no se puede iniciar sin todos sus periodos con fechas.
- **Estados del año.**

  | Acción              | Desde                    | Hacia       | Condición                                                      |
  | ------------------- | ------------------------ | ----------- | -------------------------------------------------------------- |
  | Iniciar             | `planificado`            | `en_curso`  | Tiene todos sus periodos fechados y no hay otro año `en_curso` |
  | Cerrar              | `en_curso` / `reabierto` | `cerrado`   | Todos sus periodos están cerrados                              |
  | Reabrir             | `cerrado`                | `reabierto` | Motivo y fecha límite obligatorios                             |
  | Vence la reapertura | `reabierto`              | `cerrado`   | Automático al pasar la fecha límite                            |

- **Un solo año en curso.** Solo un año puede estar `en_curso` a la vez. Es el que usa el sistema por defecto en todas las pantallas.
- **Estados del bimestre.** `planificado` → `en_curso` → `cerrado`. Solo un bimestre puede estar `en_curso`, y se inician en orden: no se puede iniciar el III sin haber cerrado el II.
- **Qué bloquea el cierre de un bimestre.** Al cerrar un bimestre ya no se pueden registrar ni modificar las sesiones de clase ni las ausencias de sus fechas (`RF-011`, `RF-012`). La carga de libretas y el consolidado docente siguen disponibles hasta que se cierre el año.
- **Reapertura.** Solo el Administrador puede reabrir un año cerrado, indicando el motivo y hasta qué fecha queda abierto. Al vencer esa fecha, el año vuelve a `cerrado` solo.
- **Calendario de eventos.** Feriados, suspensiones, jornadas pedagógicas, reuniones, actividades y exámenes, cada uno con título, tipo, fecha de inicio y fin (fin ≥ inicio) y descripción opcional.
- **Días sin clases.** Un evento marcado como **"Suspende clases"** (por defecto en feriados, suspensiones y jornadas pedagógicas) hace que ese día no se generen sesiones de clase (`RF-011`) y no cuente como sesión planificada en el CSP (`RF-020`).
- **Evento registrado después.** Si se registra una suspensión para una fecha que ya tiene sesiones generadas, el sistema elimina las sesiones **pendientes** de esa fecha. Las que ya tienen firma se conservan.
- **Quién gestiona.** Año y bimestres: el Administrador. Calendario de eventos: la decisión de suspender clases es del Director, pero la registra **cualquier perfil que tenga el permiso** `calendario.registrar` (por defecto, Administrador y Director; el Administrador puede dárselo a otro perfil, como Secretaria o Subdirector, en `RF-002`). Todos los usuarios pueden ver el calendario.
- **Operación 100% en línea.**
- **Auditoría inmutable.** Crear o editar años, bimestres y eventos, y cada cambio de estado, queda en la bitácora (`RF-003`).

## Bimestre cerrado (v4.0)

- **Qué se bloquea:** registrar, corregir, justificar o anular en asistencia de clase, marcaciones, sesiones, planificación (también su supervisión), ausencias, justificaciones, conducta y observaciones del estudiante, calendario, reporte de asistencia (novedades) y aula virtual (unidades, materiales, tareas, entregas, calificaciones y publicaciones ya hechas).
- **Qué no se bloquea:** la carga de libretas, el cierre de la medición de indicadores, el consolidado docente, ocultar o restaurar un contenido inapropiado y lo que `RF-023` permite completar tras el cierre (P-69; por confirmar).
- **Autorización:** el Director elige un bimestre cerrado, escribe el motivo y el último día permitido (hoy o posterior). Mientras está vigente, cada rol modifica en ese bimestre lo que ya podía. Vence sola al pasar la fecha; el Director puede retirarla antes. No puede haber dos vigentes del mismo bimestre. No cambia el estado del bimestre. Otorgar y retirar quedan en la bitácora.
- **Plazos propios:** la autorización no amplía otros plazos (por ejemplo, el mismo día de la asistencia de clase o las 24 horas para corregir una incidencia), ni reabre un consolidado docente cerrado (`RF-013`).
- **Reloj biométrico:** una marca atrasada de un día pasado de un bimestre cerrado queda **pendiente** y se convierte cuando exista la autorización.
- La reapertura del **año** escolar por el Administrador sigue como está y no autoriza por sí sola un bimestre cerrado.

## Mensajes del requerimiento

| Situación                        | Mensaje                                                                                        |
| -------------------------------- | ---------------------------------------------------------------------------------------------- |
| Año repetido                     | "Ya existe el año escolar 2027."                                                               |
| Fechas invertidas                | "La fecha de fin debe ser posterior a la fecha de inicio."                                     |
| Bimestre fuera del año           | "Las fechas del periodo deben estar dentro del año escolar."                                   |
| Bimestres superpuestos           | "El periodo no puede empezar antes de que termine el anterior."                                |
| Año sin bimestres completos      | "Complete las fechas de todos los periodos según la organización del año."                     |
| Otro año en curso                | "Ya hay un año escolar en curso. Ciérrelo antes de iniciar otro."                              |
| Bimestre fuera de orden          | "Debe cerrar el periodo anterior antes de iniciar este."                                       |
| Año con bimestres abiertos       | "No se puede cerrar el año: hay periodos sin cerrar."                                          |
| Reapertura incompleta            | "Indique el motivo y la fecha límite de la reapertura."                                        |
| Suspensión con sesiones firmadas | "Se eliminaron las sesiones pendientes de esas fechas. Las sesiones ya firmadas se conservan." |

## Requerimientos fuera de alcance (Out of Scope)

- **Generación de las sesiones de clase.** Corresponde a `RF-011`; este RF solo indica qué días no tienen clase.
- **Cálculo del CSP.** Corresponde a `RF-020`.
- **Semestres.** El formulario admite organización bimestral y trimestral.
- **Recuperación de clases suspendidas.** No se contempla en esta versión.
- **Sincronización con calendarios externos** (Google Calendar, Outlook). No se contempla.

## Acuerdos y puntos abiertos

- **Periodos (acordado).** El Administrador elige cuatro bimestres o tres trimestres para cada año nuevo.
- **Cierre de bimestre (acordado).** Bloquea las sesiones y ausencias de sus fechas.
- **Registro de eventos (acordado).** El Director ordena; lo registra cualquier perfil con el permiso `calendario.registrar`.

## Historia de Usuario 1: Año escolar y bimestres

**Como** Administrador
**Quiero** crear el año escolar con los periodos elegidos y controlar su estado
**Para** que todo el sistema trabaje sobre las fechas correctas.

### Escenario: Crear el año escolar

**Dado** que no existe el año 2027
**Cuando** lo creo del 01/03/2027 al 19/12/2027, completo las fechas de los bimestres I al IV y guardo
**Entonces** el sistema crea el año en estado `planificado` con sus 4 bimestres en `planificado`.

### Escenario: Año repetido

**Dado** que ya existe el año 2027
**Cuando** intento crearlo de nuevo
**Entonces** el sistema bloquea el guardado y muestra "Ya existe el año escolar 2027."

### Escenario: Fechas invertidas

**Dado** que estoy registrando un año o un bimestre
**Cuando** la fecha de fin es anterior o igual a la de inicio
**Entonces** el sistema impide guardar y muestra "La fecha de fin debe ser posterior a la fecha de inicio."

### Escenario: Bimestre fuera del año

**Dado** que el año va del 01/03/2027 al 19/12/2027
**Cuando** el bimestre IV termina el 22/12/2027
**Entonces** el sistema impide guardar y muestra "Las fechas del periodo deben estar dentro del año escolar."

### Escenario: Bimestres superpuestos

**Dado** que el bimestre I termina el 09/05/2027
**Cuando** el bimestre II empieza el 05/05/2027
**Entonces** el sistema impide guardar y muestra "El periodo no puede empezar antes de que termine el anterior."

### Escenario: Iniciar el año

**Dado** que el año 2027 está `planificado` con sus 4 bimestres y no hay otro año en curso
**Cuando** presiono "Iniciar año" y confirmo
**Entonces** el año pasa a `en_curso`
**Y** el sistema lo usa por defecto en todas las pantallas.

### Escenario: Iniciar el año sin bimestres completos

**Dado** que al año le falta la fecha de un bimestre
**Cuando** presiono "Iniciar año"
**Entonces** el sistema bloquea la acción y muestra "Complete las fechas de todos los periodos según la organización del año."

### Escenario: Otro año en curso

**Dado** que el año 2026 sigue `en_curso`
**Cuando** intento iniciar el año 2027
**Entonces** el sistema bloquea la acción y muestra "Ya hay un año escolar en curso. Ciérrelo antes de iniciar otro."

### Escenario: Iniciar y cerrar bimestres en orden

**Dado** que el bimestre I está `cerrado` y el II `planificado`
**Cuando** presiono "Iniciar" en el bimestre II
**Entonces** el bimestre II pasa a `en_curso`.

### Escenario: Bimestre fuera de orden

**Dado** que el bimestre II sigue `en_curso`
**Cuando** intento iniciar el bimestre III
**Entonces** el sistema bloquea la acción y muestra "Debe cerrar el periodo anterior antes de iniciar este."

### Escenario: Cerrar un bimestre

**Dado** que el bimestre I está `en_curso`
**Cuando** presiono "Cerrar bimestre" y confirmo
**Entonces** el bimestre pasa a `cerrado`
**Y** ya no se pueden registrar ni modificar sesiones de clase ni ausencias de sus fechas.

### Escenario: Cerrar el año con bimestres abiertos

**Dado** que el bimestre IV sigue `en_curso`
**Cuando** intento cerrar el año
**Entonces** el sistema bloquea la acción y muestra "No se puede cerrar el año: hay periodos sin cerrar."

### Escenario: Reabrir un año cerrado

**Dado** que el año 2026 está `cerrado`
**Cuando** presiono "Reabrir", indico el motivo "Corrección de libretas" y la fecha límite 15/01/2027, y confirmo
**Entonces** el año pasa a `reabierto` hasta esa fecha y la reapertura queda en la bitácora.

### Escenario: Reapertura sin motivo

**Dado** que estoy reabriendo un año
**Cuando** confirmo sin motivo o sin fecha límite
**Entonces** el sistema impide la acción y muestra "Indique el motivo y la fecha límite de la reapertura."

### Escenario: Vence la reapertura

**Dado** que el año 2026 está `reabierto` hasta el 15/01/2027
**Cuando** llega el 16/01/2027
**Entonces** el sistema lo vuelve a `cerrado` automáticamente.

## Historia de Usuario 2: Calendario de eventos

**Como** usuario con el permiso `calendario.registrar` (por encargo del Director)
**Quiero** registrar feriados, suspensiones y actividades del colegio
**Para** que los días sin clase no cuenten como sesiones planificadas y todos conozcan las fechas importantes.

### Escenario: Registrar un feriado

**Dado** que el año 2027 está en curso
**Cuando** registro "Fiestas Patrias", tipo `feriado`, del 28/07/2027 al 29/07/2027, y guardo
**Entonces** el sistema guarda el evento marcado como "Suspende clases"
**Y** en esas fechas no se generan sesiones de clase.

### Escenario: Actividad que no suspende clases

**Dado** que estoy registrando un evento
**Cuando** registro "Reunión de padres", tipo `reunion`, sin marcar "Suspende clases"
**Entonces** el sistema guarda el evento y las sesiones de ese día se generan con normalidad.

### Escenario: Suspensión registrada después

**Dado** que el 10/06/2027 ya tiene sesiones generadas, algunas firmadas
**Cuando** registro una suspensión para el 10/06/2027
**Entonces** el sistema elimina las sesiones pendientes de esa fecha, conserva las firmadas y muestra "Se eliminaron las sesiones pendientes de esas fechas. Las sesiones ya firmadas se conservan."

### Escenario: Fechas del evento invertidas

**Dado** que estoy registrando un evento
**Cuando** la fecha de fin es anterior a la de inicio
**Entonces** el sistema impide guardar y muestra "La fecha de fin debe ser posterior a la fecha de inicio."

### Escenario: Ver el calendario

**Dado** que soy cualquier usuario del sistema
**Cuando** abro "Calendario"
**Entonces** el sistema muestra los eventos del año en curso en vista mensual, con los días sin clases resaltados.

### Escenario: Usuario sin permiso para registrar

**Dado** que mi perfil no tiene el permiso `calendario.registrar`
**Cuando** abro "Calendario"
**Entonces** puedo ver los eventos, pero el sistema no me ofrece registrar, editar ni eliminar.

---

### Escenario: Semana de gestión sin clases en la que el personal trabaja (v2.0)

**Dado** que registro un evento que suspende clases
**Cuando** marco «El personal trabaja» y guardo
**Entonces** esos días no generan sesiones de clase
**Y** docentes y auxiliares siguen debiendo asistir (`RF-010`, `RF-025`)
**Y** los estudiantes no.

### Escenario: Solo aplica a eventos que suspenden clases (v2.0)

**Dado** un evento que no suspende clases
**Cuando** lo registro o le quito «Suspende clases»
**Entonces** la opción «El personal trabaja» no se ofrece y queda desactivada.

### Escenario: Feriado dentro de una semana de gestión (v2.0)

**Dado** una semana con «El personal trabaja»
**Y** que uno de sus días tiene además un evento que suspende clases sin esa opción
**Cuando** se evalúa la asistencia del personal
**Entonces** ese día no es laborable.

### Escenario: Agregar un evento desde un día del calendario (v3.0)

**Dado** que tengo permiso para registrar eventos
**Cuando** presiono el botón "+" de un día del mes
**Entonces** se abre el formulario con esa fecha; sin permiso el botón no aparece.

## Historia de Usuario 3: Bimestre cerrado (v4.0)

### Escenario: Modificar sin autorización (v4.0)

**Dado** que el I Bimestre está cerrado
**Cuando** se intenta registrar o corregir un dato de una de sus fechas
**Entonces** el sistema lo rechaza y no cambia nada.

### Escenario: El Director autoriza (v4.0)

**Dado** que soy Director y el I Bimestre está cerrado
**Cuando** autorizo cambios con un motivo y una fecha límite
**Entonces** cada rol puede modificar en ese bimestre lo que ya podía, hasta esa fecha inclusive, y la autorización queda en la bitácora.

### Escenario: La autorización vence (v4.0)

**Dado** una autorización cuya fecha límite ya pasó
**Cuando** se intenta modificar un dato del bimestre
**Entonces** el sistema lo rechaza.

### Escenario: Retirar la autorización (v4.0)

**Dado** una autorización vigente
**Cuando** el Director la retira
**Entonces** el bimestre vuelve a quedar bloqueado de inmediato.

### Escenario: Solo el Director autoriza (v4.0)

**Dado** que soy Administrador
**Cuando** abro «Bimestres cerrados»
**Entonces** veo las autorizaciones y no puedo otorgarlas ni retirarlas.

### Escenario: Marca atrasada del reloj (v4.0)

**Dado** una marca del reloj de un día pasado de un bimestre cerrado
**Cuando** se sincroniza
**Entonces** queda pendiente, y se convierte en la siguiente sincronización con autorización vigente.

### Escenario: Crear un año académico trimestral (v5.0)

**Dado** que soy Administrador y el año académico aún no existe
**Cuando** elijo «3 trimestres», completo las fechas de I a III y guardo
**Entonces** el año queda planificado con tres trimestres y el portal conserva esa organización al consultarlo.

### Escenario: Rechazar periodos que no corresponden al esquema (v5.0)

**Dado** un año nuevo configurado con tres trimestres
**Cuando** se envían dos periodos, cuatro periodos o números repetidos
**Entonces** el sistema rechaza el guardado.

### Escenario: Iniciar y cerrar un año trimestral (v5.0)

**Dado** un año planificado con tres trimestres válidos y ningún otro año en curso
**Cuando** inicio el año y después cierro sus tres trimestres en orden
**Entonces** el sistema permite iniciar y cerrar el año trimestral.

## Reglas de validación y negocio (resumen)

- **Año:** número único; fin posterior al inicio; un solo año `en_curso`; para iniciarlo necesita todos sus periodos con fechas.
- **Periodos:** cuatro bimestres (I a IV) o tres trimestres (I a III). Deben quedar dentro del año, en orden y sin solaparse. Solo uno puede estar `en_curso`.
- **Estados del año:** `planificado` → `en_curso` → `cerrado` ↔ `reabierto` (con motivo y fecha límite; vuelve solo a `cerrado` al vencer).
- **Cierre de bimestre:** bloquea sesiones y ausencias de sus fechas; libretas y consolidado siguen abiertos hasta el cierre del año.
- **Eventos:** fin ≥ inicio; "Suspende clases" activo por defecto en feriados, suspensiones y jornadas pedagógicas.
- **Efecto en sesiones:** los días que suspenden clases no generan sesiones; una suspensión posterior elimina solo las sesiones pendientes.
- **Permisos:** año y bimestres, el Administrador; eventos, cualquier perfil con `calendario.registrar` (por defecto Administrador y Director); consulta del calendario, todos.
- **Auditoría:** altas, ediciones y cambios de estado (`RF-003`).

## Anexos y Prototipo Interactivo

- 👉 **Prototipo interactivo:** Portal web. Pantallas: Años escolares (listado y formulario con la organización del año) · Calendario (vista mensual y formulario de evento). Escenarios: Año planificado · En curso · Cierre de bimestre · Reapertura · Feriado · Suspensión con sesiones firmadas.
