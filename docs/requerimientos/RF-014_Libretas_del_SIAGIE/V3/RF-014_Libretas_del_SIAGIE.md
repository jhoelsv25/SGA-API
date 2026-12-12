# RF-014: Libretas del SIAGIE

**Proyecto:** SGA Colegio — Sistema de Gestión Académica
**Módulo:** Portal Web — Libretas
**Versión:** 3.0
**Fecha:** actualización v3.0: 2026-12-11
**BA responsable:** Hever Lima
**Prioridad:** Alta | **Complejidad:** Alta | **Esfuerzo estimado:** 14 hh (IA Agéntica)
**Prerrequisitos:** `RF-002` (permisos configurables), `RF-005` (bimestres), `RF-007` (código del estudiante), `RF-008` (tutor y docentes de la sección), `RF-009` (matrículas vigentes), `RF-019` (notificaciones).

> **Cambios de la versión 3.0 sobre la 2.0 (2026-12-11)**
>
> - Importación de texto de la boleta de secundaria por código del estudiante impreso en el PDF.
> - Vista previa y descarga con el mismo generador de PDF de SGA. Las nuevas cargas conservan el texto y una capa gráfica comprimida por versión.
> - Los PDF anteriores siguen disponibles para consulta.
>
> - La carga se presenta en dos pasos (cargar y validar; procesar y publicar), con un botón para elegir uno o varios PDF.

## Consideraciones y supuestos de negocio

*   **Propósito.** Que cada estudiante y su apoderado consulten la libreta importada desde el PDF de SIAGIE y que el colegio mida el plazo de publicación. Es la fuente del **ISA**: libretas publicadas a tiempo ÷ libretas programadas × 100 (`RF-020`).
*   **El sistema no genera notas.** La libreta conserva los calificativos, conclusiones y demás texto tal como aparecen en SIAGIE.
*   **Programación.** Para cada bimestre, quien tenga el permiso `libretas.programar` (por defecto, Director y Subdirector) fija la **fecha límite** de publicación. El sistema crea una libreta `pendiente` por cada estudiante con matrícula vigente en ese momento.
    *   Si después se matricula un estudiante, se le crea su libreta `pendiente` con la misma fecha límite.
    *   Si un estudiante se retira o traslada antes de la fecha límite, su libreta pendiente se elimina y no cuenta en el ISA (`RF-009`).
    *   La fecha límite se puede cambiar mientras haya libretas pendientes; el cambio queda en la bitácora.
*   **Quién sube: configurable.** No es fijo. Lo controla el permiso `libretas.subir` con su **alcance por perfil** (`RF-002`), que el Administrador puede cambiar en cualquier momento:

    | Alcance | Puede subir libretas de… |
    |---|---|
    | `tutoria` | La sección de la que es tutor |
    | `mis_secciones` **(por defecto para Docente)** | Las secciones donde es tutor o dicta algún curso |
    | `colegio` | Cualquier sección (por ejemplo, para Secretaría o Subdirector) |
*   **Carga en bloque.** Se suben **varios PDF a la vez** (un PDF por estudiante), arrastrándolos o eligiéndolos, para una sección y un bimestre. Máximo **50 archivos** por carga y **5 MB** por archivo y **32 MB** en total por carga.
*   **Identificación en el documento (v3.0).** El código impreso del estudiante se coteja con la matrícula del año de trabajo y la sección seleccionada. Los archivos con códigos desconocidos, varias libretas para el mismo estudiante o sin texto seleccionable se muestran para revisión. Las boletas de otra sección se identifican por separado.
*   **Publicación del contenido (v3.0).** La vista previa usa el PDF que genera el backend con el texto seleccionable, los logos, los bordes y los sombreados extraídos del documento. Solo se publican las boletas asignadas que el docente conserva en la selección. SGA procesa el PDF en memoria y guarda el texto y la capa gráfica comprimida por versión.
*   **A tiempo o fuera de plazo.** La **primera** publicación fija el estado: `a_tiempo` si fue hasta el final del día de la fecha límite, `fuera_de_plazo` si fue después. Un reemplazo posterior no cambia ese estado.
*   **Reemplazo con historial.** Si se sube otra libreta para un estudiante que ya la tiene (por ejemplo, el SIAGIE corrigió una nota), se debe indicar el **motivo**. La versión anterior queda con **vigencia 0**, quién la subió y cuándo. El estudiante ve la vigente y el Director consulta el historial.
*   **Aviso.** Al publicar la libreta, el estudiante y su apoderado principal reciben una notificación (`RF-019`).
*   **Consulta.** El estudiante y sus apoderados ven y descargan sus libretas de todos los bimestres del año. La **primera vez** que alguno la abre, se registra la fecha y hora (dato complementario del ISA).
*   **Seguimiento.** El Director, el Subdirector y el tutor ven, por sección y bimestre, cuántas libretas están publicadas a tiempo, fuera de plazo, pendientes y vistas por la familia.
*   **Quién consulta.** Cada estudiante y apoderado ve solo las suyas; los docentes, solo las de sus secciones (según el alcance).
*   **Operación 100% en línea.**
*   **Auditoría inmutable.** Programación, cambio de fecha límite, cargas, reemplazos y primera vista quedan en la bitácora (`RF-003`).

## Mensajes del requerimiento

| Situación | Mensaje |
|---|---|
| Libretas programadas | "Se programaron 168 libretas del II Bimestre con fecha límite 26/07/2027." |
| Vista previa | "28 listas para importar, 2 para revisar y 1 de otra sección." |
| Libretas publicadas | "Se publicaron 30 libretas. Se notificó a los estudiantes y apoderados." |
| Archivo no PDF o pesado | "Solo se aceptan archivos PDF de hasta 5 MB." |
| Demasiados archivos | "Puede subir hasta 50 archivos por carga." |
| Código no reconocido | "El código impreso debe coincidir con un único estudiante matriculado en SGA." |
| Estudiante de otra sección | "El estudiante [Nombre] no pertenece a esta sección." |
| Libreta no programada | "El bimestre aún no tiene libretas programadas." |
| Reemplazo sin motivo | "Indique el motivo del reemplazo." |
| Sin permiso para la sección | "No tiene permiso para subir libretas de esta sección." |
| Libreta aún no publicada | "Tu libreta del II Bimestre aún no está disponible." |

## Requerimientos fuera de alcance (Out of Scope)

*   **Registro o cálculo de notas del aula real.** No se contempla.
*   **Descarga automática desde el SIAGIE.** El docente la descarga y la sube.
*   **Reportes por competencia y cuadros de mérito.** La V3 se limita a importar y presentar el contenido.
*   **Firma o constancia de recepción del apoderado.** Solo se registra la primera vista.
*   **Cálculo y reporte del ISA.** Corresponde a `RF-020`.
*   **Configuración de perfiles y permisos.** Corresponde a `RF-002`.

## Acuerdos y puntos abiertos

*   **Quién sube (acordado).** Configurable por permiso y alcance; por defecto, el tutor y los docentes que dictan en la sección.
*   **Carga (acordado).** Un PDF por estudiante, subidos en bloque.
*   **Código del estudiante (v3.0, P-12).** El formato de secundaria mostrado separa el código impreso del DNI. Falta comprobar la lectura con un PDF nativo anonimizado.
*   **Historial (v3.0).** Se conserva cada versión publicada y el acceso a los PDF publicados previamente.

## Historia de Usuario 1: Programar las libretas del bimestre

**Como** Director
**Quiero** fijar la fecha límite de publicación de las libretas del bimestre
**Para** medir si se entregan a tiempo.

### Escenario: Programar las libretas
**Dado** que el II Bimestre está en curso y hay 168 estudiantes con matrícula vigente
**Cuando** fijo la fecha límite 26/07/2027 y confirmo
**Entonces** el sistema crea 168 libretas `pendiente` y muestra "Se programaron 168 libretas del II Bimestre con fecha límite 26/07/2027."

### Escenario: Estudiante matriculado después
**Dado** que las libretas del II Bimestre ya están programadas
**Cuando** se matricula un nuevo estudiante (`RF-009`)
**Entonces** el sistema le crea su libreta `pendiente` con la misma fecha límite.

### Escenario: Estudiante retirado antes de la fecha límite
**Dado** que un estudiante tiene su libreta `pendiente`
**Cuando** se registra su retiro antes de la fecha límite
**Entonces** su libreta pendiente se elimina y deja de contar en el ISA.

### Escenario: Cambiar la fecha límite
**Dado** que hay libretas pendientes del II Bimestre
**Cuando** cambio la fecha límite al 30/07/2027
**Entonces** las libretas pendientes toman la nueva fecha y el cambio queda en la bitácora
**Y** las ya publicadas conservan su estado.

## Historia de Usuario 2: Subir las libretas en bloque

**Como** tutor o docente de la sección
**Quiero** subir de una vez los PDF de las libretas de mis estudiantes
**Para** publicarlas sin cargarlas una por una.

### Escenario: Subir y publicar a tiempo
**Dado** que soy tutor de 5.° A, las libretas del II Bimestre vencen el 26/07/2027 y hoy es 24/07/2027
**Cuando** subo 30 PDF que contienen el código impreso de cada estudiante y confirmo la vista previa
**Entonces** el sistema publica las 30 libretas como `a_tiempo`, notifica a cada estudiante y apoderado principal, y muestra "Se publicaron 30 libretas. Se notificó a los estudiantes y apoderados."

### Escenario: Publicar fuera de plazo
**Dado** que la fecha límite fue el 26/07/2027
**Cuando** publico una libreta el 28/07/2027
**Entonces** la libreta queda `fuera_de_plazo`.

### Escenario: Vista previa con archivos no reconocidos
**Dado** que subí 31 archivos y 2 no tienen un código reconocible y 1 es de un estudiante de 5.° B
**Cuando** el sistema termina de leerlos
**Entonces** muestra "28 listas para importar, 2 para revisar y 1 de otra sección." sin publicar nada todavía.

### Escenario: Rechazar la reasignación a un estudiante distinto (v3.0)
**Dado** que el código impreso identifica a un estudiante de la sección
**Cuando** se intenta publicar para otra matrícula
**Entonces** SGA rechaza la publicación.

### Escenario: Archivo inválido
**Dado** que estoy subiendo libretas
**Cuando** incluyo una imagen JPG o un PDF de 8 MB
**Entonces** el sistema rechaza ese archivo y muestra "Solo se aceptan archivos PDF de hasta 5 MB."

### Escenario: Demasiados archivos
**Dado** que estoy subiendo libretas
**Cuando** selecciono 60 archivos
**Entonces** el sistema rechaza la carga y muestra "Puede subir hasta 50 archivos por carga."

### Escenario: Bimestre sin programar
**Dado** que el III Bimestre aún no tiene libretas programadas
**Cuando** intento subir libretas del III Bimestre
**Entonces** el sistema bloquea la carga y muestra "El bimestre aún no tiene libretas programadas."

### Escenario: Sección sin permiso
**Dado** que mi perfil tiene `libretas.subir` con alcance `mis_secciones` y no dicto en 4.° B
**Cuando** intento subir libretas de 4.° B
**Entonces** el sistema rechaza la carga y muestra "No tiene permiso para subir libretas de esta sección."

### Escenario: Cambiar el alcance
**Dado** que soy Administrador
**Cuando** cambio el alcance de `libretas.subir` del perfil Docente de `mis_secciones` a `tutoria`
**Entonces** desde ese momento solo los tutores pueden subir libretas de su sección, y el cambio queda en la bitácora.

### Escenario: Validar y luego procesar en dos pasos (v2.0)

**Dado** que elegí sección, bimestre y uno o varios PDF
**Cuando** presiono "Validar archivos"
**Entonces** el sistema muestra el resultado de cada archivo sin publicar nada y recién entonces ofrece "Procesar y publicar" con la cantidad de libretas.

### Escenario: Falta elegir sección o bimestre (v2.0)

**Dado** que elegí archivos sin sección o sin bimestre
**Cuando** miro el paso de validación
**Entonces** "Validar archivos" está desactivado y el sistema indica "Elige la sección y el bimestre para validar."

## Historia de Usuario 3: Reemplazar una libreta

**Como** tutor
**Quiero** reemplazar una libreta publicada cuando el SIAGIE la corrige
**Para** que la familia vea la versión correcta sin perder la anterior.

### Escenario: Reemplazar con motivo
**Dado** que la libreta de un estudiante ya está publicada `a_tiempo`
**Cuando** subo un nuevo PDF para él con el motivo "Corrección de nota en el SIAGIE"
**Entonces** la nueva versión queda vigente, la anterior queda con vigencia 0 con quién y cuándo, y la libreta sigue `a_tiempo`.

### Escenario: Reemplazo sin motivo
**Dado** que el estudiante ya tiene libreta publicada
**Cuando** subo otro PDF sin motivo
**Entonces** el sistema impide guardar y muestra "Indique el motivo del reemplazo."

### Escenario: Historial de archivos
**Dado** que una libreta fue reemplazada
**Cuando** el Director abre su historial
**Entonces** el sistema lista cada archivo con quién lo subió, cuándo, el motivo del reemplazo y cuál es el vigente.

## Historia de Usuario 4: Consultar la libreta

**Como** estudiante o apoderado
**Quiero** ver y descargar la libreta de cada bimestre
**Para** conocer los resultados oficiales.

### Escenario: Ver la libreta publicada
**Dado** que la libreta del II Bimestre de mi hijo está publicada
**Cuando** la abro por primera vez
**Entonces** el sistema la muestra, permite descargarla y registra la fecha y hora de la primera vista.

### Escenario: Libreta aún no publicada
**Dado** que la libreta del II Bimestre aún está pendiente
**Cuando** el estudiante entra a "Mis libretas"
**Entonces** ve el bimestre con el mensaje "Tu libreta del II Bimestre aún no está disponible."

### Escenario: Libreta de otro estudiante
**Dado** que soy apoderado de un estudiante
**Cuando** intento abrir la libreta de otro estudiante
**Entonces** el sistema rechaza el acceso.

## Historia de Usuario 5: Seguimiento de la publicación

**Como** Director
**Quiero** ver el avance de la publicación de libretas por sección
**Para** asegurar que lleguen a tiempo a las familias.

### Escenario: Avance por sección
**Dado** que estoy en "Libretas" y elijo el II Bimestre
**Cuando** veo el resumen
**Entonces** el sistema muestra por sección cuántas libretas están a tiempo, fuera de plazo, pendientes y vistas por la familia, con el porcentaje a tiempo
**Y** permite ver el detalle por estudiante.

---

## Reglas de validación y negocio (resumen)

*   **Programación:** por bimestre, con fecha límite; una libreta por estudiante con matrícula vigente; se agregan nuevos matriculados; se eliminan las pendientes de retirados antes de la fecha límite.
*   **Permisos configurables:** `libretas.programar` (por defecto Director y Subdirector); `libretas.subir` con alcance por perfil `tutoria`, `mis_secciones` (por defecto para Docente) o `colegio` (`RF-002`).
*   **Carga:** solo PDF de hasta 5 MB; hasta 50 por carga; vista previa obligatoria; asignación por código impreso.
*   **Estado:** la primera publicación decide `a_tiempo` (hasta el final del día límite) o `fuera_de_plazo`; los reemplazos no lo cambian.
*   **Reemplazo:** motivo obligatorio; la versión anterior queda con vigencia 0.
*   **Aviso:** notificación al estudiante y al apoderado principal.
*   **Consulta:** solo las propias; se registra la primera vista.
*   **Auditoría:** programación, fechas, cargas, reemplazos y primera vista (`RF-003`).

## Anexos y Prototipo Interactivo

*   👉 **Prototipo interactivo:** Portal web. Pantallas: Programar libretas · Subir libretas (arrastrar archivos, vista previa con asignados / sin reconocer / otra sección, asignación manual) · Historial de una libreta · Mis libretas (estudiante y apoderado) · Avance por sección. Escenarios: Publicación a tiempo · Fuera de plazo · No reconocidos · Reemplazo · Sin permiso.


## Historia de Usuario 6: Revisar e importar el contenido de las boletas

### Escenario: Ver el contenido asignado antes de publicar (v3.0)
**Dado** que un PDF seleccionable tiene más de una página y el código impreso identifica a un estudiante de la sección
**Cuando** el tutor valida el archivo
**Entonces** la vista previa abre el PDF generado por el backend, con los logos, las líneas, los sombreados y la ubicación del texto extraídos de la boleta.

### Escenario: Marcar archivos que requieren revisión (v3.0)
**Dado** que hay PDF sin texto, con código desconocido o más de uno para un estudiante
**Cuando** se valida la carga
**Entonces** los archivos afectados quedan fuera de la publicación y se muestra el motivo.

### Escenario: Publicar solo el contenido por versión (v3.0)
**Dado** que se validó una boleta que pertenece a la sección y hay una matrícula programada
**Cuando** el tutor confirma la publicación
**Entonces** SGA guarda el texto y la capa gráfica comprimida por versión y libera el PDF original de la memoria.

### Escenario: Descargar la libreta importada (v3.0)
**Dado** que la libreta fue importada y el usuario está autorizado
**Cuando** se abre o descarga la libreta
**Entonces** el sistema genera el PDF desde lo almacenado utilizando el mismo diseño que la vista previa.

### Escenario: Comparar con una boleta nativa del colegio (v3.0)
**Dado** un PDF anonimizado de SIAGIE de varias páginas
**Cuando** se valida y publica en un entorno de prueba
**Entonces** la vista previa y la descarga muestran los valores de la boleta en su bimestre y competencia y respetan los campos vacíos, los logos, los bordes y los fondos de la tabla.
