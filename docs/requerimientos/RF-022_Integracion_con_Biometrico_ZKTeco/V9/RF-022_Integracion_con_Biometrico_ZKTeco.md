# RF-022: Integración con Biométrico ZKTeco (Marcación por Huella)

**Proyecto:** SGA Colegio — Sistema de Gestión Académica
**Módulo:** Asistencia — Marcación por biométrico
**Versión:** 9.0
**Fecha:** actualización v9.0: 2026-12-06 · actualización v8.0: 2026-12-01 · actualización v7.0: 2026-12-01 · actualización v6.0: 2026-11-28 · actualización v5.0: 2026-11-26 · actualización v4.0: 2026-11-26
**BA responsable:** Hever Lima
**Prioridad:** Media | **Complejidad:** Media | **Esfuerzo estimado:** Por estimar (depende de la prueba con el reloj real y de la red del colegio)
**Prerrequisitos:** `RF-003` (bitácora), `RF-005` (días con y sin clases), `RF-007` (personas y credenciales), `RF-010` (reglas de marcación), `RF-004` (turnos) y la cuenta de servicio `biometrico` (la crea el seed).

> **Cambios de la versión 9.0 sobre la 8.0 (2026-12-06):**
>
> - **Usuarios del reloj (solo lectura):** el programa envía a SGA-API una **foto completa** de los usuarios que tiene el reloj (código, nombre, privilegio y si está habilitado) y el SGA los cruza con las personas por el código biométrico. El programa **solo lee**: nunca escribe, da de alta ni borra usuarios en el reloj; las altas y bajas las hace el colegio en el propio reloj. **Nunca se guardan claves ni huellas.**
> - Pantalla Biométrico → «Usuarios del reloj» con resumen y filtros; asignar a una persona un código que el reloj tiene y que nadie usa, y revisar los nombres que no coinciden. El modal del código biométrico permite **elegir** entre los usuarios del reloj sin persona en lugar de teclear.
> - Lista del personal vigente (docentes y administrativos) **sin código biométrico**: quien nunca va a marcar.
> - Tabla `usuarios_biometrico` y permiso `permiso.biometrico.usuarios` (Administrador, Soporte TI y Secretaria por defecto), migración `0065`. Se agrega `POST /api/biometrico/agente/usuarios`; el contrato de los demás endpoints no cambia.
> - Límite del cuerpo JSON de la API: de 100 kb a 1 MB, para que quepa la foto de 5000 usuarios.

> **Cambios de la versión 8.0 sobre la 7.0 (2026-12-01):**
>
> - **Marcas rechazadas del reloj:** pantalla Biométrico → «Marcas rechazadas» para ver las marcas que no se pudieron convertir en asistencia (código sin persona, persona no vigente, solo personal, duplicada, rebote…). Antes solo quedaban en la tabla, sin forma de verlas.
> - Permiso nuevo `permiso.biometrico.marcas` (Administrador, Soporte TI y Secretaria por defecto), migración `0064`.
> - **Reprocesar** las marcas «sin persona» de un código tras asignarlo a una persona, y **descartar** las de prueba (`SIM-###`) sin borrarlas (estado `descartada`).

> **Cambios de la versión 7.0 sobre la 6.0 (2026-12-01):**
>
> - **El programa del reloj habla solo con SGA-API por HTTPS** (ya no escribe en PostgreSQL). La aprobación del equipo pasa a dos rutas del agente (`equipo/solicitar` y `equipo/estado`) y a una gestión web con permiso propio `permiso.biometrico.equipos` y bitácora. El contrato de `/sincronizar`, `/programacion` y `/sincronizaciones` no cambia.
> - Los equipos del agente se guardan en `equipos_acceso` con plataforma `4` (agente biométrico). Los «usuarios del reloj» se agregan en la versión 9.0.

> **Cambios de la versión 6.0 sobre la 5.0 (decisión del responsable, 2026-11-28):**
>
> - **Salida fija:** una sola entrada y una sola salida. La salida es la primera marca que se registra después de la entrada; las posteriores quedan rechazadas («Ya registró su entrada y su salida hoy.») y en la bitácora. Reemplaza «la última marca es la salida» de la versión 4.0, por lo que el resultado puede diferir del que muestra el propio reloj. Una marca mal puesta se corrige a mano (`RF-010` V8).
> - **Conciliación de marcas (observación 19):** pantalla de solo lectura que contrasta, por persona y día, el reloj, la asistencia (kiosko y registro manual) y las firmas de clase, con la última sincronización de cada reloj. Las correcciones se hacen donde ya existen, con su motivo.

> **Cambios de la versión 5.0 sobre la 4.0 (2026-11-26):**
>
> - «Día sin clases» deja de implicar `fuera_de_turno` para el personal cuando el calendario indica que **el personal trabaja** (`RF-005` V2, `RF-010` V6).

> **Cambios de la versión 4.0 sobre la 3.0 (2026-11-26):**
>
> - **Entrada = primera marca del día; salida = última.** Comprobado con la exportación real del reloj de octubre de 2026: se cumple en 936 de 936 registros diarios por persona.
> - Una marca posterior reemplaza la salida; una intermedia queda rechazada con su motivo. El rebote solo se aplica mientras no hay salida.
> - La pantalla Biométrico explica cómo funciona el marcado.

> **Cambios de la versión 3.0 sobre la 2.0 (2026-11-07):**
>
> - **Programa de escritorio en lugar de la app puente por HTTP.** Un programa de escritorio de Windows (**SGA Biométrico**, proyecto aparte `SGA-NET-BIOMETRICO`) lee el reloj por la red local y **guarda cada marcación cruda directamente en la base de datos** (`marcaciones_biometricas`). Ya no hay envío por API, latido ni órdenes al reloj desde el sistema.
> - **El SGA convierte las marcas crudas en asistencia.** Cuando el programa del reloj termina una sincronización (tarea programada de Windows o botón «Sincronizar») avisa con `NOTIFY biometrico_procesar` y el servidor convierte en ese momento las marcas pendientes con las reglas de `RF-010`. No hay revisión periódica.
> - **Se eliminan** el registro del reloj como equipo de tipo `biometrico`, la clave de la app, la configuración remota del reloj (IP, puerto, órdenes de prueba), el estado y las alertas de la app/reloj, el desfase de hora alertado por el servidor y la bandeja de marcaciones pendientes. Una marca que no se puede convertir queda **rechazada** con su motivo en la misma tabla.
> - **Aprobación del equipo.** El programa usa la cuenta de servicio `biometrico` y queda «Esperando aprobación» hasta que el administrador lo aprueba en Configuración → Biométrico.

## Consideraciones y supuestos de negocio

- **Propósito.** Añadir el reloj biométrico de huella ZKTeco como **otro método de marcación de asistencia al colegio**, junto al kiosko (código/QR + PIN) y la marcación manual (`RF-010`). El docente pone el dedo y su marcación aparece en el sistema sin que nadie la registre a mano.
- **Quién marca con el reloj (acordado).** **Solo los docentes**. Los estudiantes siguen en el kiosko. **Un solo reloj**, solo entrada y salida del colegio.
- **Compatible con la línea ZKTeco.** Modelo confirmado: **ZKTeco MB20-VL/ID**. Falta la prueba real de lectura por red con el equipo (P-37). Este RF usa únicamente la **huella**.
- **Una sola asistencia, varios orígenes.** Las marcaciones del reloj se guardan en `marcaciones` con origen `biometrico`; el panel "Marcaciones de hoy", la falta al colegio, los indicadores, etc. las toman sin cambios.
- **Mismas reglas de `RF-010`.** El reloj solo aporta **quién** y **a qué hora**:
  - Entrada y salida asignadas por la **hora de la marca**: la más temprana del día = entrada y la **siguiente registrada** = salida, que queda fija (v6.0). Una sola marca es entrada. El botón entrada/salida del reloj se ignora.
  - Resultado `puntual`, `tardanza`, `salida_anticipada` o `fuera_de_turno` según el turno del personal.
  - Una entrada y una salida por día; las demás marcas no cuentan (v6.0). La persona debe ser personal vigente (docente o administrativo).
  - **Rebote del dedo:** mientras no haya salida, una segunda marca dentro de `biometrico.minutos_antirrebote` (5 por defecto) se ignora (P-42; v4.0).
- **Misma asistencia por dos vías (P-44).** Si ya existe una marcación del docente **de otra vía** a menos de `marcacion.minutos_duplicado_entre_vias` (30 por defecto; 0 la desactiva), la marca nueva es la misma asistencia: no se guarda y queda rastro en la bitácora. La marcación manual no se descarta, pero cuenta como otra vía.
- **Entrada y salida por la hora de la marca.** Si llega una marca anterior a la entrada ya guardada (por ejemplo, un lote atrasado), pasa a ser la entrada y la guardada se convierte en salida; el cambio queda en la bitácora.
- **Cómo llegan las marcaciones.** El programa **SGA Biométrico**, en un computador del colegio **en la misma red que el reloj**, lee las marcaciones por red (SDK de ZKTeco, puerto 4370) y las inserta en `marcaciones_biometricas` (serie del reloj, código de usuario, fecha y hora). Se conecta a la base con un rol de **mínimo privilegio** (solo insertar marcas y pedir la aprobación del equipo) y conexión cifrada. El servidor **nunca se conecta al reloj**.
- **Vínculo persona ↔ huella.** Cada docente tiene en el reloj un **ID de usuario**; en el sistema se le asigna el mismo ID como **código biométrico** (único por persona). El sistema **no guarda huellas ni plantillas**, solo el ID y la marcación (Ley N.° 29733).
- **Hora de la marcación.** La hora válida es la del reloj (P-36). Si el programa no pudo guardar de inmediato (sin internet), conserva la cola y reintenta; el servidor procesa por hora de marca.
- **Sin duplicados.** La misma marca (reloj, código y hora) no se guarda dos veces, aunque el programa la reenvíe.
- **Marcas que no se pueden convertir.** Queda **rechazada**, con su motivo, en `marcaciones_biometricas`: código sin persona, persona no vigente, persona que no es personal (estudiante), rebote, duplicada, intermedia o posterior a la salida (v6.0). Una marca sin turno configurado **queda pendiente** hasta que exista el turno.
- **Quién configura.** Soporte TI y Administrador configuran el programa a mano (IP y puerto del reloj, clave de comunicación, datos de la base) y aprueban el equipo. Asignar códigos biométricos: **Soporte TI**, **Administrador** y **Secretaria**.
- **Cambio de reloj.** Se enrolan las huellas en el reloj nuevo con los **mismos ID** y se cambia la IP en el programa. Las marcaciones anteriores y los códigos se conservan.
- **Qué NO reemplaza.** El kiosko y la marcación manual siguen funcionando. El kiosko de sesiones (`RF-011`) no cambia.
- **Datos personales.** Es información biométrica de empleados: el colegio debe contar con su consentimiento (P-40).
- **Auditoría inmutable.** Quedan en la bitácora (`RF-003`): asignación y cambio de códigos biométricos y marcas descartadas por coincidir con otra vía. Las marcas crudas conservan su estado, motivo y fecha de proceso.

## Mensajes del requerimiento

| Situación                           | Mensaje                                                                      |
| ----------------------------------- | ---------------------------------------------------------------------------- |
| Código biométrico asignado          | "Código biométrico asignado a [Nombre]."                                     |
| Código biométrico quitado           | "Código biométrico quitado a [Nombre]."                                      |
| Código biométrico repetido          | "Ese código biométrico ya pertenece a otra persona."                         |
| Código con formato inválido         | "El código biométrico solo admite letras y números (máximo 20)."             |
| Rechazo: código sin persona         | "El código del reloj no corresponde a ninguna persona."                      |
| Rechazo: persona no vigente         | "La persona no está vigente como docente o personal administrativo."         |
| Rechazo: persona que no es personal | "El reloj biométrico solo registra personal (docentes y administrativos)."   |
| Rechazo: rebote                     | "Se ignoró: segunda marca seguida del mismo dedo (rebote)."                  |
| Rechazo: duplicada                  | "Ya existe una marcación de esta persona a esa misma hora."                  |
| Rechazo: marca intermedia (v4.0)    | "No cuenta: ya hay una entrada anterior y una salida posterior."             |
| Rechazo: coincide con otra vía      | "Ya existe una marcación de esta persona en esa franja, hecha por otra vía." |

## Requerimientos fuera de alcance (Out of Scope)

- Almacenar huellas, plantillas o fotos del reloj. Reconocimiento facial o por tarjeta.
- Control de acceso físico (puerta, torniquete).
- Marcación de estudiantes con el reloj. Firma de sesiones de clase con huella.
- Que el servidor se conecte al reloj o que el reloj envíe solo (_push_/ADMS).
- **Configurar el reloj o dar órdenes (probar, leer, sincronizar) desde el SGA web.** Se hace en el programa de escritorio.
- **Estado y alertas de la app o del reloj en el SGA** (última comunicación, reloj sin respuesta, desfase de hora).
- **Bandeja de marcaciones pendientes con asignar/descartar.** Las marcas no convertibles quedan rechazadas con su motivo.
- Envío de SMS o WhatsApp por la marcación (`RF-019`). Descuentos por tardanza o planillas.
- Instalación del reloj, cableado y red del colegio: labor de soporte técnico.

## Acuerdos y puntos abiertos

- **Acordado con el BA:** línea ZKTeco (P-37); solo docentes y solo entrada/salida (P-39); un solo reloj y configuración manual (P-41); el programa de escritorio inserta directo en la base de datos (2026-11-07).
- **Pendiente de validar con el colegio** (ver `PENDIENTES.md`): P-36 (hora válida), P-37 (prueba real con el MB20-VL/ID), P-38 (computador del colegio para el programa), P-40 (consentimiento), P-42 (minutos de rebote) y P-44 (ventana entre vías, hoy 30 min).

## Historia de Usuario 1: Vincular a las personas con el reloj

**Como** Soporte TI, Administrador o Secretaria
**Quiero** asignar a cada docente su código biométrico y dejar el programa del reloj funcionando
**Para** que las marcaciones del reloj se reconozcan en el sistema.

### Escenario: Asignar el código biométrico a una persona

**Dado** que Pedro Quispe ya enroló su huella en el reloj con el ID `152`
**Cuando** asigno el código biométrico `152` a Pedro en el sistema
**Entonces** el sistema muestra "Código biométrico asignado a Pedro Quispe." y sus marcaciones del reloj se le atribuyen.

### Escenario: Código biométrico repetido

**Dado** que el código `152` ya pertenece a otra persona
**Cuando** intento asignarlo a una segunda persona
**Entonces** el sistema muestra "Ese código biométrico ya pertenece a otra persona." y no guarda el cambio.

### Escenario: Poner en marcha el programa del reloj

**Dado** que el programa SGA Biométrico está configurado con el reloj y la base de datos
**Cuando** lo inicio por primera vez
**Entonces** queda «Esperando aprobación» y no lee ni guarda marcas hasta que el administrador aprueba el equipo en Configuración → Biométrico.

### Escenario: Cambiar el reloj por uno similar

**Dado** que el reloj se dañó y compramos otro de la línea ZKTeco
**Cuando** enrolo las huellas en el reloj nuevo con los mismos ID y actualizo la IP en el programa
**Entonces** las marcaciones siguen atribuyéndose a cada docente y se conserva el historial anterior.

## Historia de Usuario 2: Marcar con huella

**Como** docente
**Quiero** marcar mi asistencia poniendo el dedo en el reloj
**Para** que quede registrada sin usar código ni PIN.

### Escenario: Docente marca su entrada a tiempo

**Dado** que el turno del personal es a las 07:30 con 10 minutos de tolerancia y mi código biométrico está asignado
**Cuando** pongo el dedo en el reloj a las 07:35
**Entonces** el sistema registra mi entrada como `puntual` con origen `biometrico` y aparece en "Marcaciones de hoy".

### Escenario: Docente llega tarde

**Dado** el mismo turno
**Cuando** marco a las 07:50
**Entonces** el sistema registra mi entrada como `tardanza` con 10 minutos.

### Escenario: Docente marca dos veces la entrada

**Dado** que ya marqué mi entrada hoy
**Cuando** vuelvo a poner el dedo a los pocos minutos
**Entonces** el sistema no registra una segunda entrada.

### Escenario: Docente marca la salida

**Dado** que ya marqué mi entrada hoy
**Cuando** pongo el dedo a las 14:03
**Entonces** el sistema registra mi salida, sin importar si el reloj la envió como "entrada".

### Escenario: Salida anticipada

**Dado** que el turno del personal termina a las 15:00
**Cuando** marco mi salida a las 13:00
**Entonces** el sistema registra la salida como `salida_anticipada`.

### Escenario: Marcación en día sin clases

**Dado** que hoy es feriado o día sin clases (`RF-005`)
**Y** que, si la persona es del personal, el calendario no indica que trabaja (v5.0)
**Cuando** marco en el reloj
**Entonces** el sistema registra la marcación como `fuera_de_turno`.

### Escenario: Persona que no es personal vigente

**Dado** que un ID del reloj pertenece a una persona que no es docente ni administrativo vigente
**Cuando** el sistema procesa su marcación
**Entonces** no la registra como asistencia y la marca cruda queda rechazada con su motivo.

### Escenario: Docente marca en el kiosko (o a mano) y luego en el reloj

**Dado** que ya marqué mi entrada hoy a las 07:35 en el kiosko (o la registró Secretaría a mano) y la variable de minutos entre vías es 30
**Cuando** a las 07:55 pongo el dedo en el reloj
**Entonces** el sistema no guarda la marca del reloj como salida porque coincide con mi entrada, y deja el rastro en la bitácora.

### Escenario: Marca atrasada anterior a la entrada ya registrada

**Dado** que mi entrada guardada es de las 09:10 (marcada en el kiosko) y el reloj tenía guardada una marca de las 07:05
**Cuando** el programa guarda esa marca atrasada
**Entonces** el sistema registra mi entrada a las 07:05 y la marca de las 09:10 pasa a ser mi salida, con su resultado recalculado y el cambio en la bitácora.

### Escenario: La salida queda fija (v6.0)

**Dado** que el reloj entrega para un docente 07:59, 08:00, 09:49 y 18:10, y el rebote es de 5 minutos
**Cuando** el sistema las procesa en orden
**Entonces** la entrada es 07:59, la de 08:00 se rechaza como rebote, la salida es 09:49 y la de 18:10 se rechaza porque ya tiene entrada y salida.

### Escenario: Conciliación de un día (v6.0)

**Dado** que tengo la opción «Conciliación de marcas»
**Cuando** elijo una fecha
**Entonces** veo por persona su entrada y salida con la vía, sus marcas del reloj con estado y motivo y cuántas clases firmó
**Y** se señalan: marcas del reloj sin convertir, marcas del reloj o firmas de clase sin entrada, salida faltante de un día pasado y clases sin firma de quien registró asistencia
**Y** las marcas del reloj sin personal asociado aparecen aparte, junto con la última sincronización.

### Escenario: Guía de marcado (v4.0)

**Dado** que entro a una pantalla de Biométrico
**Cuando** abro "¿Cómo funciona el marcado?"
**Entonces** veo las reglas de la asistencia y la diferencia entre el reloj, el kiosko de asistencia y el kiosko de sesiones.

## Historia de Usuario 3: Lectura, guardado y confiabilidad

**Como** Soporte TI
**Quiero** que el programa lea el reloj y guarde las marcaciones aunque haya fallas
**Para** no perder asistencia.

### Escenario: El programa lee y guarda las marcaciones

**Dado** que el programa está aprobado y el reloj en la misma red
**Cuando** un docente marca en el reloj
**Entonces** en pocos minutos la marca queda guardada, el sistema la convierte en asistencia y aparece en "Marcaciones de hoy" con origen `biometrico`.

### Escenario: Marcaciones guardadas con retraso

**Dado** que el computador o el internet estuvieron caídos de 07:30 a 09:00 y el reloj guardó 15 marcaciones
**Cuando** el programa se recupera
**Entonces** guarda las marcas pendientes y el sistema las registra con la hora en que se marcó, en orden, aplicando puntual/tardanza según esa hora.

### Escenario: Marcación reenviada

**Dado** que el programa vuelve a guardar una marca ya recibida (mismo reloj, código y hora)
**Cuando** la base la recibe
**Entonces** no la duplica.

### Escenario: Solicitud y aprobación del equipo por HTTPS

**Dado** que el programa pide aprobación con su cuenta de servicio y la huella del equipo
**Cuando** el administrador abre Configuración → Biométrico → Equipos y aprueba (con vigencia opcional), rechaza o revoca
**Entonces** el programa consulta su estado (`pendiente`, `aprobado`, `rechazado` o `revocado`) y solo lee y envía marcas mientras esté `aprobado` y vigente; cada resolución queda en la bitácora (`RF-003`).

### Escenario: Cuenta del programa no válida

**Dado** que la cuenta no existe, o está inactiva o eliminada
**Cuando** el programa solicita o consulta el equipo
**Entonces** recibe 404 («La cuenta … no existe.») o 403 («La cuenta … está inactiva o eliminada.»).

### Escenario: Equipo sin aprobar

**Dado** que el administrador no ha aprobado el equipo
**Cuando** el programa intenta funcionar
**Entonces** no lee ni guarda marcas.

## Historia de Usuario 4: Marcas rechazadas

**Como** Soporte TI
**Quiero** ver por qué una marca del reloj no se convirtió en asistencia
**Para** corregir la causa (por ejemplo, asignar un código que faltaba).

### Escenario: Marca con ID desconocido

**Dado** que el reloj registró una marca del ID `300` que no pertenece a nadie
**Cuando** el sistema procesa las marcas
**Entonces** la marca queda rechazada con el motivo "El código del reloj no corresponde a ninguna persona." y no se pierde.

## Historia de Usuario 5: Ver y resolver las marcas rechazadas

**Como** Soporte TI o Secretaria
**Quiero** ver las marcas del reloj que no se convirtieron en asistencia
**Para** corregir un código mal asignado y no perder asistencia.

### Escenario: Ver las marcas rechazadas

**Dado** que el reloj envió marcas que el sistema rechazó
**Cuando** abro Biométrico → Marcas rechazadas
**Entonces** veo, de los últimos 7 días, el resumen por motivo y por código (los códigos con más rechazos primero) y la lista paginada con reloj, código, fecha y hora, motivo y equipo, con filtros por fechas, motivo y código.

### Escenario: Asignar el código y reprocesar

**Dado** que una marca fue rechazada porque su código no corresponde a ninguna persona
**Cuando** asigno ese código a una persona y se reprocesan sus marcas
**Entonces** las marcas de ese código vuelven a procesarse y generan asistencia con su hora original; repetir la acción no duplica asistencia y queda en la bitácora quién lo pidió (`RF-003`).

### Escenario: Descartar marcas de prueba

**Dado** que hay marcas rechazadas de prueba (por ejemplo, códigos `SIM-###`)
**Cuando** las descarto indicando el motivo
**Entonces** salen de la lista, no se borran (quedan en estado `descartada` con su motivo original) y la acción queda en la bitácora.

## Historia de Usuario 6: Cruzar los usuarios del reloj con las personas

**Como** Soporte TI o Secretaria
**Quiero** ver qué usuarios tiene el reloj y a qué persona del SGA corresponde cada uno
**Para** asignar los códigos sin equivocarme y detectar a quien nunca va a marcar.

### Escenario: El programa envía los usuarios del reloj

**Dado** que el programa del reloj leyó todos los usuarios del aparato
**Cuando** los envía al sistema
**Entonces** cada usuario se agrega o se actualiza (nombre, privilegio y si está habilitado), los que estaban y ya no vinieron quedan marcados «ya no está en el reloj» sin borrarse, y enviar la misma lista otra vez no cambia nada más que la hora de lectura.

### Escenario: El reloj no se pudo leer

**Dado** que el programa envía una lista vacía (o solo con códigos vacíos)
**Cuando** el sistema la recibe
**Entonces** no marca a nadie como ausente.

### Escenario: Ver los usuarios del reloj

**Dado** que el reloj ya envió sus usuarios
**Cuando** abro Biométrico → Usuarios del reloj
**Entonces** veo tarjetas con cuántos usuarios no tienen persona, cuántos no coinciden de nombre, cuántos ya no están en el reloj y cuántas personas del personal no tienen código, y una tabla paginada con código, nombre en el reloj, persona asociada, estado y puntaje de coincidencia, con filtros por reloj, estado y búsqueda.

### Escenario: Asignar a una persona un código del reloj

**Dado** que un usuario del reloj no tiene persona
**Cuando** elijo «Asignar a una persona» y busco a la persona
**Entonces** el código del reloj queda como su código biométrico (con la misma regla de código único y la misma bitácora) y la fila pasa a mostrar a esa persona.

### Escenario: El nombre del reloj no coincide con la persona

**Dado** que el código de un usuario del reloj pertenece a una persona cuyo nombre casi no se parece
**Cuando** reviso la fila
**Entonces** veo ambos nombres lado a lado y el estado «No coincide», para corregir el código en el reloj o en el sistema.

### Escenario: Elegir el código en vez de teclearlo

**Dado** que asigno el código biométrico a una persona
**Cuando** abro el modal del código
**Entonces** además del campo de texto puedo elegir uno de los usuarios del reloj que aún no tienen persona (código – nombre).

### Escenario: Personal sin código biométrico

**Dado** que hay docentes o administrativos vigentes sin código
**Cuando** consulto la lista de personal sin código
**Entonces** veo quiénes son, porque esas personas nunca van a marcar con el reloj.

## Reglas de validación y negocio (resumen)

- **Reloj:** uno solo; solo docentes. El equipo del programa se aprueba en Configuración → Biométrico.
- **Código biométrico:** único por persona; vincula la marca con la persona. **Huellas:** nunca se guardan.
- **Entrada/salida:** automáticas: primera marca = entrada y la siguiente = salida, que queda fija (v6.0). **Resultado:** igual que `RF-010`.
- **Lectura:** el programa de escritorio lee el reloj por la red local y envía las marcas a SGA-API por HTTPS (`x-biometrico-key`); el servidor nunca se conecta al reloj.
- **Hora:** la del reloj.
- **Duplicados:** no se guarda dos veces la misma marca; una marca de otra vía a menos de _N_ minutos es la misma asistencia.
- **Marcas no convertibles:** quedan rechazadas con motivo; sin turno, quedan pendientes.
- **Usuarios del reloj:** solo lectura; la foto del reloj es completa e idempotente; nunca se borran ni se guardan claves ni huellas. Estados (en este orden): fuera del reloj, deshabilitado, sin persona, no coincide (menos de la mitad de las palabras del nombre más corto en común, sin tildes ni signos y en cualquier orden) y coincide.
- **Auditoría:** cambios de código y marcas descartadas por otra vía en la bitácora (`RF-003`).

## Contrato del agente (SGA-NET-BIOMETRICO ↔ SGA-API)

Prefijo `/api/biometrico/agente`; todas las rutas exigen el encabezado `x-biometrico-key` (`BIOMETRICO_API_KEY`).

| Ruta | Cuerpo / consulta | Respuesta 200 |
|---|---|---|
| `POST /sincronizar` | `{ relojSerie, equipo?, ultimaMarca?, marcaciones: [{ codigoUsuario, fechaHora, tipoReloj? }] }` | `{ relojSerie, recibidas, insertadas, procesadas, rechazadas, enEspera, ultimaMarca }` |
| `GET /programacion` | — | horas programadas |
| `GET /sincronizaciones` | — | última sincronización por reloj |
| `POST /usuarios` | `{ relojSerie, usuarios: [{ codigo, nombre?, privilegio?, habilitado? }] }` (máx. 5000) | `{ recibidos, nuevos, actualizados, yaNoEstan }` |
| `POST /equipo/solicitar` | `{ cuenta, equipoHash, nombre, plataforma }` | `{ estado, vigenteHasta }` |
| `GET /equipo/estado?cuenta=&equipoHash=` | — | `{ estado, vigenteHasta }` (actualiza el último acceso) |

- **Fechas:** `fechaHora` y `ultimaMarca` van en la hora local del reloj, `"YYYY-MM-DD HH:mm:ss"` (se acepta `T` en lugar del espacio y se normaliza); sin zona horaria. `vigenteHasta` es ISO-8601 UTC o `null`.
- **Errores:** 401 clave ausente o inválida (o agente deshabilitado); 400 validación (mensajes en español); 403 cuenta inactiva o eliminada; 404 cuenta inexistente o equipo sin solicitud. No se limita la tasa, por lo que no hay 429.
- **Usuarios del reloj:** es una **foto completa**: en una transacción se agrega o actualiza cada usuario (`visto_en` = ahora, `en_reloj` = verdadero) y se marca `en_reloj` = falso a los de esa serie que no vinieron (nunca se borran). Se descartan los códigos vacíos, se recortan el código (50) y el nombre (100) y, si un código se repite, vale el último. Una lista vacía no marca a nadie. `privilegio`: 0 usuario, 3 administrador del reloj. 400 si pasan de 5000 o un campo no es válido.
- **Idempotencia:** un lote reenviado no duplica marcas (índice único reloj + código + fecha y hora); `insertadas` cuenta solo las nuevas. `equipo/solicitar` es idempotente por cuenta + `equipoHash` y no reinicia un equipo ya resuelto.

### Gestión web de equipos del agente

Permiso `permiso.biometrico.equipos` (Administrador y Soporte TI por defecto). `GET /api/biometrico/equipos?estado=` (1 pendiente, 2 aprobado, 3 rechazado, 4 revocado) y `POST /api/biometrico/equipos/:id/aprobar` (`{ vigenteHasta? }`), `/rechazar` y `/revocar` (`{ motivo? }`). Transiciones: pendiente → aprobado/rechazado; aprobado → revocado; rechazado o revocado → aprobado.

### Marcas rechazadas (permiso `permiso.biometrico.marcas`)

| Ruta | Entrada | Respuesta 200 |
|---|---|---|
| `GET /api/biometrico/marcas-rechazadas` | `desde`, `hasta` (AAAA-MM-DD; por defecto los últimos 7 días), `motivo` (contiene), `codigo` (contiene), `pagina` (1), `limite` (25, máx. 100) | `{ datos: [{ id, relojSerie, codigoUsuario, fechaHora, motivo, equipo }], total, pagina, limite, totalPaginas }` — más recientes primero; `equipo` es el de la última sincronización de ese reloj |
| `GET /api/biometrico/marcas-rechazadas/resumen` | `desde`, `hasta` | `{ desde, hasta, total, porMotivo: [{ motivo, total }], porCodigo: [{ codigoUsuario, total, sinPersona }] }` — los más frecuentes primero (50 códigos como máximo) |
| `POST /api/biometrico/marcas-rechazadas/reprocesar` | `{ codigoUsuario, relojSerie? }` | `{ reabiertas, procesadas, rechazadas, enEspera }` — vuelve a pendiente solo las rechazadas por «sin persona» y procesa; idempotente |
| `POST /api/biometrico/marcas-rechazadas/descartar` | `{ ids[] (1–500), motivo }` | `{ descartadas }` — solo las que seguían rechazadas |

Errores: 400 validación (fechas inválidas o `desde` posterior a `hasta`), 401 sin sesión, 403 sin permiso.

### Usuarios del reloj (permiso `permiso.biometrico.usuarios`)

| Ruta | Entrada | Respuesta 200 |
|---|---|---|
| `GET /api/biometrico/usuarios-reloj` | `relojSerie`, `estado` (`todos`, `sin_persona`, `persona_sin_reloj`, `no_coincide`, `deshabilitado`, `fuera_del_reloj`), `busqueda` (código, nombre del reloj, nombre o documento de la persona), `pagina` (1), `limite` (25, máx. 100) | `{ datos: [{ relojSerie, codigo, nombreReloj, privilegio, habilitado, enReloj, vistoEn, persona: { id, nombreCompleto, tipo } \| null, puntajeNombre, estado }], total, pagina, limite, totalPaginas }` |
| `GET /api/biometrico/usuarios-reloj/resumen` | `relojSerie?` | `{ totalUsuarios, coinciden, sinPersona, noCoinciden, deshabilitados, fueraDelReloj, personasSinReloj, personasSinCodigo, ultimaLectura }` |
| `GET /api/biometrico/personas-sin-codigo` | `busqueda`, `pagina`, `limite` | `{ datos: [{ personaId, nombreCompleto, documento, tipo }], total, pagina, limite, totalPaginas }` — personal vigente (docentes y administrativos) sin código |

- La persona asociada es la **vigente** cuyo código biométrico es igual al código del usuario. `puntajeNombre` va de 0 a 1 (palabras en común sobre las del nombre más corto, sin tildes, signos ni orden) y es `null` si falta alguno de los dos nombres; por debajo de 0,5 el estado es «no coincide».
- `persona_sin_reloj` lista a las personas vigentes con código que ningún usuario presente en el reloj tiene (con `relojSerie` y `codigo` de la persona, y `nombreReloj` en `null`); solo aplica si ya llegó alguna foto. No entra en «todos».
- La asignación usa el endpoint existente `PUT /api/biometrico/personas/:id/codigo` (`permiso.biometrico.codigos`).

## Anexos y Prototipo Interactivo

- **Esquema:** Reloj ZKTeco → (red local, puerto 4370) → **SGA Biométrico** (PC del colegio) → (PostgreSQL, TLS, rol de mínimo privilegio) → tabla `marcaciones_biometricas` → `NOTIFY biometrico_procesar` al terminar cada sincronización → proceso del SGA-API → `marcaciones` (origen `biometrico`).
- **Tabla `marcaciones_biometricas`:** serie del reloj, código de usuario, fecha y hora, estado (`pendiente`, `procesada`, `rechazada`), motivo de rechazo y marcación resultante. Índice único por (serie, código, hora).
- **Variables del sistema:** `biometrico.minutos_antirrebote` y `marcacion.minutos_duplicado_entre_vias`. Configuración del proceso: `BIOMETRICO_PROCESADOR_ACTIVO` (no hay intervalo: se procesa con cada sincronización).
- **Tabla `usuarios_biometrico`:** serie del reloj, código de usuario, nombre, privilegio, habilitado, visto en y en el reloj; clave (serie, código). Sin claves ni huellas.
- Pantallas: Biométrico → Usuarios del reloj · Docentes (código biométrico) · "Marcaciones de hoy" · Configuración → Biométrico (horas de sincronización y aprobar el equipo).
