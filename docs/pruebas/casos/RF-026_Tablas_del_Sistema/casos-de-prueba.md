# Casos de prueba — RF-026: Tablas del Sistema

**Fuente:** [`RF-026` V1](../../../requerimientos/RF-026_Tablas_del_Sistema/V1/RF-026_Tablas_del_Sistema.md) · **Total de casos:** 26

| ID | HU | Escenario | Precondición (Dado) | Acción (Cuando) | Resultado esperado | Back verificado con | Pantalla |
|---|---|---|---|---|---|---|---|
| CP-RF026-01 | HU1 | Ver una tabla | que mi rol tiene la opción «Parentescos» | la abro | veo cada valor con su nombre, orden, vigencia y estado, incluidos los dados de baja. | unitarias | Chrome |
| CP-RF026-02 | HU1 | Registrar un valor | que mi rol está en `tablas.roles_administran` | registro en «Parentescos» el valor «Padrastro» | el sistema lo guarda activo, le asigna un código y muestra "Valor registrado." aparece en el formulario de apoderados. | unitarias y Chrome | Parcial: falta ver «Padrastro» en el formulario de apoderados |
| CP-RF026-03 | HU1 | Nombre repetido | que existe el valor «Madre» | registro «madre» | el sistema no lo guarda y muestra "Ya existe un valor con ese nombre en esta tabla." | unitarias y Chrome | Chrome |
| CP-RF026-04 | HU1 | Cambiar el nombre | que hay registros con el motivo «Licencia» | cambio su nombre a «Licencia con goce» | esos registros conservan el valor y muestran el nombre nuevo. | unitarias y Chrome | Chrome |
| CP-RF026-05 | HU1 | Dar de baja | un valor activo usado en registros anteriores | lo doy de baja | deja de ofrecerse en los formularios nuevos los registros anteriores lo siguen mostrando. | unitarias y Chrome | Chrome |
| CP-RF026-06 | HU1 | Reactivar | un valor dado de baja | lo activo | vuelve a ofrecerse si está dentro de su vigencia. | unitarias y Chrome | Chrome |
| CP-RF026-07 | HU1 | Vigencia futura | un valor con «desde» posterior a hoy | — | no se ofrece en los formularios hasta esa fecha. | unitarias y Chrome | Chrome |
| CP-RF026-08 | HU1 | Vigencia vencida | un valor con «hasta» anterior a hoy | — | deja de ofrecerse y la tabla lo muestra como «Fuera de vigencia». | unitarias y API real | Chrome (estado «Fuera de vigencia») |
| CP-RF026-09 | HU1 | Vigencia invertida | — | indico «hasta» anterior a «desde» | el sistema muestra "La fecha «hasta» debe ser igual o posterior a la fecha «desde»." | unitarias y API real | Sin probar en pantalla |
| CP-RF026-10 | HU1 | Tabla cerrada | la tabla «Condición del docente» | intento registrar un valor nuevo | el sistema no lo permite y muestra "Esta tabla no admite valores nuevos." | unitarias y API real | Chrome |
| CP-RF026-11 | HU1 | Última opción | que solo queda un valor disponible en una tabla | intento darlo de baja | el sistema muestra "La tabla debe conservar al menos un valor disponible." | unitarias y Chrome | Chrome |
| CP-RF026-12 | HU1 | Rol que solo consulta | que mi rol tiene la opción de la tabla pero no está en `tablas.roles_administran` | — | veo la tabla sin botones de cambio un intento de cambio responde "Su rol no puede modificar las tablas del sistema." | unitarias | Sin probar en pantalla |
| CP-RF026-13 | HU1 | Rol sin la opción | que mi rol no tiene la opción de la tabla | entro por la dirección | veo «Acceso no permitido». | unitarias y API real | Chrome |
| CP-RF026-14 | HU1 | Bitácora | — | registro o cambio un valor | la bitácora guarda quién, cuándo, el valor anterior y el nuevo. | unitarias y consulta en Supabase de pruebas | — |
| CP-RF026-15 | HU2 | Solo lo disponible | — | abro un formulario con una lista | ofrece los valores disponibles, en el orden definido. | unitarias y Chrome | Chrome |
| CP-RF026-16 | HU2 | Valor no disponible | un valor dado de baja | se intenta registrar con él | el sistema lo rechaza y muestra los valores permitidos. | unitarias y API real | — |
| CP-RF026-17 | HU2 | Conservar el valor anterior | un apoderado con un parentesco dado de baja | edito otros datos | el sistema guarda sin exigir cambiar el parentesco. | unitarias y API real | Sin probar en pantalla |
| CP-RF026-18 | HU2 | Importación masiva | — | importo personas con un parentesco o una condición | se aceptan los valores disponibles de la tabla. | unitarias | — |
| CP-RF026-19 | HU2 | Tipo de evento nuevo | que registré el tipo «Simulacro» sin suspensión de clases | creo un evento con ese tipo | se guarda sin suspender clases, salvo que lo marque en el evento. | API real | Chrome |
| CP-RF026-20 | HU2 | Motivo de justificación nuevo | que registré un motivo nuevo | el docente justifica una sesión | puede elegirlo, y exige documento solo si su código está en la variable. | unitarias y API real | Sin probar en pantalla |
| CP-RF026-21 | HU2 | Instrumento renombrado | que cambié el nombre de «Lista de cotejo» | descargo una sesión con ese instrumento | el anexo se sigue imprimiendo. | unitarias y API real | Sin probar en pantalla |
| CP-RF026-22 | HU3 | Cargos en la sección | que mi rol puede administrar cargos | — | la sección «Tablas del sistema» incluye «Cargos». | migración en Supabase de pruebas | Chrome |
| CP-RF026-23 | HU3 | Catálogo curricular en la sección | — | — | la sección «Tablas del sistema» incluye «Catálogo curricular», que deja el grupo «Seguimiento docente» y conserva sus roles. | migración en Supabase de pruebas | Chrome |
| CP-RF026-24 | HU3 | Alta en el catálogo curricular | — | registro una competencia, capacidad, enfoque o valor | queda disponible en la planificación. | unitarias y API real | Chrome |
| CP-RF026-25 | HU3 | Baja en el catálogo curricular | — | doy de baja una competencia, capacidad, enfoque o valor | deja de ofrecerse y las sesiones ya planificadas conservan su texto. | unitarias y Chrome | Chrome |
| CP-RF026-26 | HU1 | Confirmar la baja | un valor activo | presiono «Dar de baja» en una tabla o en el catálogo curricular | pregunta en una ventana; con «Sí» lo da de baja y con «No» no cambia nada. | No aplica | Chrome (2026-11-28: parentesco, enfoque y valor de enfoque) |

## Ejecución 2026-11-28

- API: pruebas en `test/features/catalogos/` y las de cada módulo que usa las listas.
- Supabase de pruebas con la migración 0051: 46 valores iniciales y menú «Tablas del sistema».
- Chrome con Director, Secretaría, Administrador y Docente de prueba. **Error encontrado y corregido:**
  en una competencia sin desempeños no aparecía el campo para agregar el primero. Además, el menú
  lateral de la web es una lista propia y hubo que agregarle la sección.
- Se dejaron sembrados: valores «Padrastro (E2E)», «Simulacro E2E» y «Capacitación E2E»; el evento
  «Simulacro E2E de prueba» (20/12/2026); el apoderado de prueba DNI 99900077 (con su cuenta),
  vinculado a «Estudiante Uno E2E»; y en el catálogo curricular la competencia, capacidad,
  enfoque, valor y desempeño «de prueba E2E» (los elementos quedan de baja).
