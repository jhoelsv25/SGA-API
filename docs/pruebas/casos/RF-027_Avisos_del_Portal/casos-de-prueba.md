# Casos de prueba · RF-027 Avisos del portal público

**Fuente:** [RF-027 V1](../../../requerimientos/RF-027_Avisos_del_Portal/V1/RF-027_Avisos_del_Portal.md)

| ID          | Escenario                | Resultado esperado                                                                                | Capa         |
| ----------- | ------------------------ | ------------------------------------------------------------------------------------------------- | ------------ |
| CP-RF027-01 | Crear y programar        | Un usuario autorizado guarda el aviso y sus fechas. El alta se audita.                            | Back + Front |
| CP-RF027-02 | Validar los datos        | Los valores inválidos reciben un error y no sustituyen el aviso.                                  | Back + Front |
| CP-RF027-03 | Mostrar el aviso vigente | La portada consulta como máximo un aviso vigente según la fecha de Lima y muestra su enlace.      | Back + Front |
| CP-RF027-04 | Retirar un aviso         | La edición desactiva el aviso y se registra en la bitácora.                                       | Back + Front |
| CP-RF027-05 | Cerrar y reabrir         | El portal recuerda «Ahora no» durante la sesión del navegador y vuelve a abrir el aviso a pedido. | Front        |

Los casos CP-RF027-01 a 04 tienen pruebas automatizadas de backend. Los cinco casos se comprobaron en Chrome con datos ficticios, desde la pantalla de Institución y en la portada. La migración aún no se ha aplicado en PostgreSQL.
