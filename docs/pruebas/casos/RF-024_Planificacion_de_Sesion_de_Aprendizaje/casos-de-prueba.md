# Casos de prueba — RF-024: Planificación de la Sesión de Aprendizaje

**Fuente:** [`RF-024` V4](../../../requerimientos/RF-024_Planificacion_de_Sesion_de_Aprendizaje/V4/RF-024_Planificacion_de_Sesion_de_Aprendizaje.md) · **Total de casos:** 53 · **Nuevos en V4:** 3 (CP-RF024-51 a 53)

Verificado: servidor 44 de 50 (88 %); pantalla 20 de 50 (40 %) **(V4, estimado: se suman 2 casos de servidor y 2 de pantalla)**. «unitarias»: `test/features/planificacion-sesiones/` y `test/features/sesiones-clase/`.

| ID | HU | Escenario | Precondición (Dado) | Acción (Cuando) | Resultado esperado | Back verificado con | Front verificado con |
|---|---|---|---|---|---|---|---|
| CP-RF024-01 | HU1 | Carga inicial desde el CNEB | que el sistema se instala | se cargan los datos iniciales | existen las áreas del colegio con sus competencias, las capacidades de cada competencia y los desempeños por grado de 1.° a 5.°. | Sin verificar | No aplica |
| CP-RF024-02 | HU1 | Corregir un desempeño | que el desempeño de una competencia tiene un error | el administrador lo corrige y guarda | las planificaciones **nuevas** usan el texto corregido · las ya hechas conservan el texto con el que se guardaron. | Sin verificar | Sin verificar |
| CP-RF024-03 | HU1 | Vincular curso con área | que el curso «Educación Física» de 1.° existe | se vincula con el área «Educación Física» | el docente de ese curso ve solo las competencias de esa área. | unitarias | Sin verificar |
| CP-RF024-04 | HU1 | Código duplicado | que ya existe la competencia con ese código en el área | se intenta crear otra igual | el sistema lo rechaza. | Sin verificar | No aplica |
| CP-RF024-05 | HU2 | Datos informativos automáticos | que el docente elige su bloque de Educación Física de 1.° único del 12/10 | abre el editor | el sistema llena institución, docente, área, bimestre, nivel y grado, fecha, sección y duración. (v2.0) | Chrome 2026-11-28 | Chrome 2026-11-28 |
| CP-RF024-06 | HU2 | Elegir competencia, capacidades y desempeños | que el docente elige la competencia «Se desenvuelve de manera autónoma a través de su motricidad» | abre la lista de capacidades y desempeños | ve las capacidades de esa competencia y los desempeños de 1.° año · puede marcar los que trabajará y **precisar** el texto del desempeño. | Chrome 2026-11-28 | Chrome 2026-11-28 |
| CP-RF024-07 | HU2 | Varias competencias | que la sesión trabaja dos competencias | el docente agrega la segunda | ambas figuran en los propósitos con su campo temático. | Sin verificar | Sin verificar |
| CP-RF024-08 | HU2 | Evaluación | que el docente registra evidencia, criterios e instrumento | guarda | quedan en la sección VII. | Chrome 2026-11-28 | Chrome 2026-11-28 |
| CP-RF024-09 | HU2 | Enfoques y competencias transversales | que el docente elige el enfoque intercultural | guarda | se propone la lista de valores y actividades del enfoque para que marque, ajuste o escriba las suyas. (v2.0) | Sin verificar | Sin verificar |
| CP-RF024-10 | HU2 | Secuencia didáctica con tiempos | que el bloque dura 90 minutos | el docente pone Inicio 15, Desarrollo 65 y Cierre 10 | el sistema acepta los tiempos porque suman 90. | unitarias | Chrome 2026-11-28 |
| CP-RF024-11 | HU2 | Tiempos que no suman | que los tiempos suman 70 en un bloque de 90 | marca la planificación como lista | el sistema avisa "Los tiempos de Inicio, Desarrollo y Cierre suman 70 min; el bloque dura 90." y no la deja en `lista`. | unitarias | Sin verificar |
| CP-RF024-12 | HU2 | Guardar borrador incompleto | que faltan secciones | el docente guarda como borrador | se guarda sin validar la completitud. | Chrome 2026-11-28 | Chrome 2026-11-28 |
| CP-RF024-13 | HU2 | Marcar lista incompleta | que no hay desempeños elegidos | el docente la marca lista | el sistema indica qué falta y la deja en `borrador`. | unitarias | Sin verificar |
| CP-RF024-14 | HU2 | Planificar para una fecha futura, en cualquier momento | que es domingo a las 22:00 | el docente planifica sus sesiones del lunes al viernes | el sistema las guarda para esas fechas sin restricción de hora. | unitarias | Sin verificar |
| CP-RF024-15 | HU2 | Docente ajeno | que la sesión es de otro docente | intenta planificarla | el sistema lo impide. | unitarias | Sin verificar |
| CP-RF024-16 | HU2 | Avance y acciones arriba (v3.0) | que abro el editor de una sesión sin publicar | reviso la parte superior | veo el avance, lo que falta y los botones «Guardar borrador» y «Publicar para seguimiento», que siguen visibles al desplazarme. | No aplica | Chrome 2026-11-28 |
| CP-RF024-17 | HU2 | Publicar para seguimiento (v3.0) | una sesión completa | pulso «Publicar para seguimiento» | se guarda, queda «Publicada» y puedo descargarla en Word y PDF. | Chrome 2026-11-28 | Chrome 2026-11-28 |
| CP-RF024-18 | HU2 | Cambiar una sesión publicada (v3.0) | una sesión «Publicada» a la que cambié algo | pulso «Guardar borrador» y confirmo | vuelve a borrador hasta que la publique otra vez; también puedo publicarla directamente. | Chrome 2026-11-28 | Chrome 2026-11-28 |
| CP-RF024-19 | HU2 | Espacio para escribir (v3.0) | que abro el editor en una computadora | se muestra la hoja | el menú lateral aparece plegado, puedo desplegarlo, y al salir vuelve a como estaba. | No aplica | Chrome 2026-11-28 |
| CP-RF024-20 | HU3 | Vista semanal | que el docente tiene 12 bloques en la semana | abre "Mi planificación" | ve los 12 bloques con el estado de cada uno (`sin planificar`, `borrador`, `lista`, `ejecutada`). | Chrome 2026-11-28 | Chrome 2026-11-28 |
| CP-RF024-21 | HU3 | Copiar a otras secciones | que la planificación de 1.° único es igual para 2 secciones del mismo grado y área | la copia | se crean las planificaciones en esas secciones como `borrador` con los datos informativos de cada una. | unitarias | Sin verificar |
| CP-RF024-22 | HU3 | Copiar a otra fecha | que el docente repite la sesión la semana siguiente | la copia a esa fecha | se crea un `borrador` para ese bloque. | unitarias | Sin verificar |
| CP-RF024-23 | HU4 | Vista previa | una planificación con datos | el docente abre la vista previa | ve las secciones I a IX en el orden del modelo. (v2.0) | unitarias y Chrome 2026-11-28 | Chrome 2026-11-28 |
| CP-RF024-24 | HU4 | Descargar Word y PDF | una planificación `lista` | el docente descarga | obtiene un .docx y un PDF con el modelo del colegio y los datos informativos llenos. | Chrome 2026-11-28 | Chrome 2026-11-28 |
| CP-RF024-25 | HU4 | Descarga de un borrador | una planificación `borrador` | el docente la descarga | el documento lleva la marca "BORRADOR". | unitarias | Sin verificar |
| CP-RF024-26 | HU4 | Lema del año (v2.0) | que la variable `institucion.lema_anual` tiene texto | se genera el documento | encabeza la sesión; si está vacía, la línea se omite. | unitarias | Chrome 2026-11-28 |
| CP-RF024-27 | HU4 | Una sesión para varias secciones (v2.0) | que el docente tiene el mismo curso y grado en las secciones A y B | agrega la sección B a su planificación de A | el documento muestra «A, B» y el rango de fechas de esa semana · la sección B sigue sin planificación propia hasta que se copie. | unitarias | Sin verificar |
| CP-RF024-28 | HU4 | Sección de otro curso (v2.0) | una sección que no es del mismo curso, grado y docente | se intenta agregar | el sistema muestra "Solo puede agregar otras secciones suyas del mismo curso y grado." | unitarias | Sin verificar |
| CP-RF024-29 | HU4 | Producto, coordinador y acuerdos (v2.0) | que el docente escribe producto, coordinador(a) y acuerdos | guarda | figuran en las secciones I, VII y VIII y en las firmas; las entradas vacías se descartan. | unitarias | Sin verificar |
| CP-RF024-30 | HU4 | Proponer coordinador y acuerdos (v2.0) | que el docente ya guardó una sesión con coordinador(a) y acuerdos | crea otra | el editor los propone y puede cambiarlos. | unitarias | Sin verificar |
| CP-RF024-31 | HU4 | Propósito y mapa visual (v2.0) | que la sesión tiene propósito y hasta 6 conceptos con su definición | se genera el documento | el propósito cierra el Inicio y el mapa visual aparece en el Desarrollo. | unitarias | Sin verificar |
| CP-RF024-32 | HU4 | Materiales del formato anterior (v2.0) | una planificación con materiales impresos, manipulativos o digitales | se genera el documento | aparecen en la columna de materiales y recursos, junto a la columna de comunidad. | unitarias | Sin verificar |
| CP-RF024-33 | HU4 | Lista de cotejo anexa (v2.0) | que el instrumento es «Lista de cotejo» y hay criterios | se genera el documento | se agrega un anexo por sección con sus estudiantes matriculados en orden alfabético y una columna por criterio. | unitarias y Chrome 2026-11-28 | Chrome 2026-11-28 |
| CP-RF024-34 | HU4 | Instrumento distinto (v2.0) | que el instrumento no es «Lista de cotejo» | se genera el documento | no se agrega anexo. | unitarias | Sin verificar |
| CP-RF024-35 | HU4 | Finalidad e indicadores (v3.0) | que el instrumento es «Lista de cotejo» y escribí la finalidad y la descripción de mis criterios | se genera el documento | cada anexo muestra la «Finalidad» y, bajo cada criterio, su descripción. | unitarias y Chrome 2026-11-28 | Chrome 2026-11-28 |
| CP-RF024-36 | HU4 | Sin finalidad ni descripciones (v3.0) | que no escribí la finalidad ni las descripciones | publico y genero el documento | no se exige nada más y el anexo sale sin esa fila ni descripciones. | unitarias | Sin verificar |
| CP-RF024-37 | HU4 | Criterio quitado (v3.0) | un criterio vacío o quitado | guardo | su descripción se descarta con él y las demás siguen junto a su criterio. | unitarias y Chrome 2026-11-28 | Chrome 2026-11-28 |
| CP-RF024-38 | HU4 | Copiar conserva la lista de cotejo (v3.0) | una sesión con finalidad y descripciones | la copio a otra sección o fecha | la copia las conserva. | unitarias | Sin verificar |
| CP-RF024-39 | HU4 | Formato compacto del modelo (v3.0) | una sesión con datos | la veo en el editor o la descargo en Word o PDF | usa un solo tamaño de letra, filas compactas, márgenes angostos y los colores del modelo del colegio. | unitarias y Chrome 2026-11-28 | Chrome 2026-11-28 |
| CP-RF024-40 | HU5 | Sesión con planificación lista | una sesión de hoy con planificación `lista` | el subdirector abre "Sesiones de hoy" | ve la marca de planificación y puede abrirla en solo lectura. | Chrome (recorrido anterior) | Sin verificar |
| CP-RF024-41 | HU5 | Sesión sin planificación | una sesión de hoy sin planificación | el subdirector abre el panel | ve «Sin planificación». | Chrome (recorrido anterior) | Sin verificar |
| CP-RF024-42 | HU5 | Firma con planificación | una sesión con planificación `lista` | el docente firma el ingreso en el kiosko | la planificación pasa a `ejecutada` y el tema de la sesión se toma de su título. | unitarias | Sin verificar |
| CP-RF024-43 | HU5 | Firma sin planificación | una sesión sin planificación | el docente firma el ingreso con el tema escrito | la firma procede (según P-90) y la sesión queda sin planificación. | unitarias | Sin verificar |
| CP-RF024-44 | HU5 | Planificación bloqueada tras la firma | una planificación `ejecutada` | el docente intenta editarla | el sistema muestra "La sesión ya se firmó. La planificación no se puede modificar." | unitarias | Sin verificar |
| CP-RF024-45 | HU6 | Ver sin editar | una planificación del docente | el supervisor la abre | la ve completa en solo lectura, sin botones de edición. | unitarias y Chrome 2026-11-28 | Chrome 2026-11-28 |
| CP-RF024-46 | HU6 | Comentar | una planificación | el supervisor escribe un comentario y lo envía | el docente lo ve en su planificación y recibe un aviso (`RF-019`) · queda con autor, fecha y hora. | unitarias | Sin verificar |
| CP-RF024-47 | HU6 | Registrar horas reales | una sesión planificada de 08:00 a 09:30 y firmada | el supervisor registra que el docente estuvo en el aula de 08:10 a 09:00 | la sesión guarda las horas reales y 50 minutos reales en el aula de 90 planificados (40 minutos de diferencia). | Sin verificar | Sin verificar |
| CP-RF024-48 | HU6 | Docente no estuvo en el aula | una sesión firmada en el kiosko | el supervisor registra «no estuvo en el aula» con una observación | la sesión conserva su estado de firma y queda marcada con la verificación. | unitarias | Sin verificar |
| CP-RF024-49 | HU6 | Comentario o verificación de otro rol | un usuario sin la opción de supervisión | intenta comentar o registrar horas reales | el sistema lo impide. | unitarias | Sin verificar |
| CP-RF024-50 | HU6 | El supervisor intenta editar | una planificación | el supervisor intenta modificar su contenido | el sistema lo impide. | unitarias | Sin verificar |
| CP-RF024-51 | HU3 | Copiar a otro grado de la misma área (v4.0) | que el docente dicta Matemática en 1.° A y 2.° A y planificó 1.° A | la copia al bloque de 2.° A | se crea el `borrador` en 2.° A con los datos de ese bloque. | unitarias | Pasa en Chrome (semana simulada) |
| CP-RF024-52 | HU3 | Copiar a otra área (v4.0) | que el docente dicta Matemática y Comunicación | copia de Matemática a un bloque de Comunicación | el sistema lo impide: "Solo se puede copiar a bloques de la misma área curricular." | unitarias | Pasa en Chrome (el bloque de otra área no se ofrece) |
| CP-RF024-53 | HU3 | Asistente de IA apagado (v4.0) | que `sesion.ia_habilitada` está en `false` | el docente abre el editor o llama a la API de asistencia | no ve el botón y la API responde que la IA no está habilitada. | unitarias | Sin verificar |

## Ejecución en Chrome (2026-11-28, base de pruebas, migración 0050)

- Docente de prueba: llenar la hoja, quitar el criterio del medio (su descripción se fue con él), publicar, descargar Word y PDF.
- Sesión publicada con cambios: «Guardar borrador» pide confirmación; cancelar no cambia nada; publicar de nuevo.
- Menú lateral plegado en el editor y restaurado al salir; sin desborde a 390 px; Director ve la hoja y el anexo.
- Corregido durante la prueba: al publicar salían dos avisos («guardada como borrador» y «publicada»).

Evidencias: [editor](evidencias/v3-editor-lista-cotejo.png), [barra](evidencias/v3-barra-publicada-con-cambios.png), [dirección](evidencias/v3-vista-director-anexo.png).

Sin probar: el Word abierto en Microsoft Word (se revisó su contenido con pruebas y la vista rápida del sistema).
