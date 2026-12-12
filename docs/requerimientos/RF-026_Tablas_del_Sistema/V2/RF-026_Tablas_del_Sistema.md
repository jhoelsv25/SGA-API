# RF-026: Tablas del Sistema

**Proyecto:** SGA Colegio — Sistema de Gestión Académica
**Módulo:** Portal Web — Configuración
**Versión:** 2.0
**Fecha:** actualización v2.0: 2026-12-11
**BA responsable:** Hever Lima
**Prioridad:** Media | **Complejidad:** Alta
**Prerrequisitos:** `RF-002` (menú por rol), `RF-003` (bitácora), `RF-004` (variables del sistema).

> **Origen:** observaciones 10, 21 y 22 del colegio, aprobadas el 2026-11-28 (decisiones P7 y P8 del
> [plan de observaciones](../../../Plan-Observaciones-2026-11-28.md)).

> **Cambios de la versión 2.0 sobre la 1.0**
>
> - El menú lateral muestra una sola entrada «Tablas del sistema».
> - La portada agrupa los accesos en tarjetas y conserva las rutas y permisos de cada catálogo.

## Consideraciones y supuestos de negocio

- **Propósito.** Las listas que alimentan los formularios (motivos, tipos, parentescos y otras) se
  administran desde el portal, sin cambiar el programa.
- **Cada valor** tiene nombre, orden, vigencia (desde y hasta, opcionales) y estado activo. El
  código lo genera el sistema al crearlo y no cambia.
- **Nada se borra.** Un valor se da de baja; lo ya registrado conserva su valor y se sigue mostrando.
- **Confirmación.** Toda baja, en las tablas y en el catálogo curricular, se confirma antes en una
  ventana con «Sí» y «No». Activar no pide confirmación.
- **Seleccionable.** Un valor se puede elegir si está activo y la fecha de hoy (hora del colegio)
  está dentro de su vigencia. Al editar un registro, se puede conservar el valor que ya tenía.
- **Siempre queda una opción.** No se puede dejar una lista sin ningún valor seleccionable.
- **Quién administra (P7).** Ve cada tabla quien tiene su opción de menú; la modifica además quien
  tiene un rol incluido en la variable `tablas.roles_administran` (inicial: Administrador y
  Director).
- **Menú (v2.0).** La entrada «Tablas del sistema» abre una portada de tarjetas agrupadas por tema. Cada tarjeta enlaza a la pantalla existente y se muestra según el permiso de menú de su destino. Buscar por el nombre de un catálogo asignado encuentra la entrada única «Tablas del sistema».
- **Auditoría.** Cada alta y cambio queda en la bitácora con el valor anterior y el nuevo.

## Tablas

| Tabla                               | Admite valores nuevos | Regla que depende de un valor                                                                                                                                                                                                              |
| ----------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Motivos de justificación            | Sí                    | «Permiso personal» cuenta para el tope anual; «Otro» exige observación; «Permiso personal» y «Licencia» muestran el aviso de la norma. Los motivos que exigen documento siguen en la variable `sesion.justificacion_motivos_con_documento` |
| Motivos de ausencia del aula        | Sí                    | «Otro» exige observación                                                                                                                                                                                                                   |
| Tipos de evento del calendario      | Sí                    | Cada tipo indica si suspende clases por defecto                                                                                                                                                                                            |
| Tipos de observación del estudiante | Sí                    | —                                                                                                                                                                                                                                          |
| Gravedad de las faltas              | No                    | El resumen de conducta cuenta leve, grave y muy grave                                                                                                                                                                                      |
| Parentescos                         | Sí                    | —                                                                                                                                                                                                                                          |
| Grados de instrucción               | Sí                    | —                                                                                                                                                                                                                                          |
| Condición del docente               | No                    | El reporte a la UGEL depende de ella (`RF-025`)                                                                                                                                                                                            |
| Niveles de logro                    | No                    | Escala del Currículo Nacional                                                                                                                                                                                                              |
| Instrumentos de evaluación          | Sí                    | «Lista de cotejo» imprime el anexo (`RF-024`)                                                                                                                                                                                              |
| Momentos de la sesión               | No                    | La planificación tiene Inicio, Desarrollo y Cierre                                                                                                                                                                                         |
| Tipos de material                   | Sí                    | —                                                                                                                                                                                                                                          |
| Referencias bibliográficas          | Sí                    | —                                                                                                                                                                                                                                          |

En las tablas que no admiten valores nuevos se puede cambiar el nombre, el orden, la vigencia y el
estado.

No son tablas editables los estados internos (borrador, aprobado, anulado), los tipos de marca ni
los códigos de la UGEL.

## Mensajes del requerimiento

| Situación           | Mensaje                                                           |
| ------------------- | ----------------------------------------------------------------- |
| Valor creado        | "Valor registrado."                                               |
| Valor actualizado   | "Valor actualizado."                                              |
| Nombre repetido     | "Ya existe un valor con ese nombre en esta tabla."                |
| Tabla cerrada       | "Esta tabla no admite valores nuevos."                            |
| Vigencia invertida  | "La fecha «hasta» debe ser igual o posterior a la fecha «desde»." |
| Última opción       | "La tabla debe conservar al menos un valor disponible."           |
| Rol sin permiso     | "Su rol no puede modificar las tablas del sistema."               |
| Valor no disponible | "{Dato} no válido. Valores permitidos: {nombres}."                |

## Historia de Usuario 1: Administrar una tabla

**Como** Director
**Quiero** agregar y ajustar los valores de una tabla
**Para** adaptar los formularios sin pedir cambios al programa.

### Escenario: Ver una tabla

**Dado** que mi rol tiene la opción «Parentescos»
**Cuando** la abro
**Entonces** veo cada valor con su nombre, orden, vigencia y estado, incluidos los dados de baja.

### Escenario: Registrar un valor

**Dado** que mi rol está en `tablas.roles_administran`
**Cuando** registro en «Parentescos» el valor «Padrastro»
**Entonces** el sistema lo guarda activo, le asigna un código y muestra "Valor registrado."
**Y** aparece en el formulario de apoderados.

### Escenario: Nombre repetido

**Dado** que existe el valor «Madre»
**Cuando** registro «madre»
**Entonces** el sistema no lo guarda y muestra "Ya existe un valor con ese nombre en esta tabla."

### Escenario: Cambiar el nombre

**Dado** que hay registros con el motivo «Licencia»
**Cuando** cambio su nombre a «Licencia con goce»
**Entonces** esos registros conservan el valor y muestran el nombre nuevo.

### Escenario: Dar de baja

**Dado** un valor activo usado en registros anteriores
**Cuando** lo doy de baja
**Entonces** deja de ofrecerse en los formularios nuevos
**Y** los registros anteriores lo siguen mostrando.

### Escenario: Reactivar

**Dado** un valor dado de baja
**Cuando** lo activo
**Entonces** vuelve a ofrecerse si está dentro de su vigencia.

### Escenario: Vigencia futura

**Dado** un valor con «desde» posterior a hoy
**Entonces** no se ofrece en los formularios hasta esa fecha.

### Escenario: Vigencia vencida

**Dado** un valor con «hasta» anterior a hoy
**Entonces** deja de ofrecerse y la tabla lo muestra como «Fuera de vigencia».

### Escenario: Vigencia invertida

**Cuando** indico «hasta» anterior a «desde»
**Entonces** el sistema muestra "La fecha «hasta» debe ser igual o posterior a la fecha «desde»."

### Escenario: Tabla cerrada

**Dado** la tabla «Condición del docente»
**Cuando** intento registrar un valor nuevo
**Entonces** el sistema no lo permite y muestra "Esta tabla no admite valores nuevos."

### Escenario: Última opción

**Dado** que solo queda un valor disponible en una tabla
**Cuando** intento darlo de baja
**Entonces** el sistema muestra "La tabla debe conservar al menos un valor disponible."

### Escenario: Rol que solo consulta

**Dado** que mi rol tiene la opción de la tabla pero no está en `tablas.roles_administran`
**Entonces** veo la tabla sin botones de cambio
**Y** un intento de cambio responde "Su rol no puede modificar las tablas del sistema."

### Escenario: Rol sin la opción

**Dado** que mi rol no tiene la opción de la tabla
**Cuando** entro por la dirección
**Entonces** veo «Acceso no permitido».

### Escenario: Bitácora

**Cuando** registro o cambio un valor
**Entonces** la bitácora guarda quién, cuándo, el valor anterior y el nuevo.

### Escenario: Confirmar la baja

**Cuando** presiono «Dar de baja» en una tabla o en el catálogo curricular
**Entonces** el sistema pregunta en una ventana si deseo dar de baja ese dato
**Y** con «Sí» lo da de baja y con «No» no cambia nada.

## Historia de Usuario 2: Usar los valores en los formularios

**Como** usuario que registra datos
**Quiero** elegir entre los valores vigentes
**Para** registrar con las listas del colegio.

### Escenario: Solo lo disponible

**Cuando** abro un formulario con una lista
**Entonces** ofrece los valores disponibles, en el orden definido.

### Escenario: Valor no disponible

**Dado** un valor dado de baja
**Cuando** se intenta registrar con él
**Entonces** el sistema lo rechaza y muestra los valores permitidos.

### Escenario: Conservar el valor anterior

**Dado** un apoderado con un parentesco dado de baja
**Cuando** edito otros datos
**Entonces** el sistema guarda sin exigir cambiar el parentesco.

### Escenario: Importación masiva

**Cuando** importo personas con un parentesco o una condición
**Entonces** se aceptan los valores disponibles de la tabla.

### Escenario: Tipo de evento nuevo

**Dado** que registré el tipo «Simulacro» sin suspensión de clases
**Cuando** creo un evento con ese tipo
**Entonces** se guarda sin suspender clases, salvo que lo marque en el evento.

### Escenario: Motivo de justificación nuevo

**Dado** que registré un motivo nuevo
**Cuando** el docente justifica una sesión
**Entonces** puede elegirlo, y exige documento solo si su código está en la variable.

### Escenario: Instrumento renombrado

**Dado** que cambié el nombre de «Lista de cotejo»
**Cuando** descargo una sesión con ese instrumento
**Entonces** el anexo se sigue imprimiendo.

## Historia de Usuario 3: Catálogo curricular y cargos en la misma sección

**Como** Director
**Quiero** administrar competencias, capacidades, enfoques, valores y cargos desde la misma sección
**Para** no buscar las listas en varios menús.

### Escenario: Cargos en la sección

**Dado** que mi rol puede administrar cargos
**Entonces** la portada «Tablas del sistema» incluye la tarjeta «Cargos».

### Escenario: Catálogo curricular en la sección

**Entonces** la portada «Tablas del sistema» incluye la tarjeta «Catálogo curricular» y conserva el acceso configurado para esa pantalla.

### Escenario: Alta en el catálogo curricular

**Cuando** registro una competencia, capacidad, enfoque o valor
**Entonces** queda disponible en la planificación.

### Escenario: Baja en el catálogo curricular

**Cuando** doy de baja una competencia, capacidad, enfoque o valor
**Entonces** deja de ofrecerse y las sesiones ya planificadas conservan su texto.

## Historia de Usuario 4: Encontrar las tablas desde una sola pantalla

### Escenario: Abrir la portada de tablas (v2.0)

**Dado** que el rol tiene acceso a uno o más catálogos

**Cuando** selecciono «Tablas del sistema» en el menú lateral

**Entonces** veo una sola entrada de menú y las tarjetas de los catálogos permitidos agrupadas por tema. En móvil, las tarjetas se muestran en una columna.

### Escenario: Navegar a una tabla y volver (v2.0)

**Dado** que estoy en la portada de tablas

**Cuando** abro una tarjeta y selecciono «Tablas del sistema» en la ruta de navegación

**Entonces** veo primero la pantalla existente del catálogo y luego vuelvo a la portada.

### Escenario: Conservar el acceso de cada catálogo (v2.0)

**Dado** que mi rol solo tiene asignado un catálogo

**Cuando** abro la portada o intento acceder a la URL de otro catálogo

**Entonces** la portada muestra una sola tarjeta y el sistema mantiene el bloqueo de la otra pantalla. Si no tengo ninguna tabla asignada, la entrada de menú y la portada quedan fuera de mi acceso.

## Pendientes

Ver `P-108`, `P-109` y `P-110` en [PENDIENTES.md](../../PENDIENTES.md).
