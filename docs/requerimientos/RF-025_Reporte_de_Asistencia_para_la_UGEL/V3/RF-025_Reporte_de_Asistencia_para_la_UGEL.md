# RF-025: Reporte de Asistencia para la UGEL (Anexos 03 y 04)

**Versión:** 3.0 — **Fecha:** 2026-12-11 · **BA responsable:** Hever Lima
**Prerrequisitos:** `RF-010`, `RF-022` V10 (la asistencia del personal viene del Excel del reloj).

> **Cambios de la versión 3.0 sobre la 2.0 (reunión del 2026-12-11):** todo lo de la V2 se conserva, excepto la regla de la **tercera tardanza**.
>
> - **Antes:** solo la tardanza número 3 del mes salía como `3T` y se sumaban los minutos de todas.
> - **Ahora:** **cada 3 tardanzas** (`asistencia.tardanzas_para_inasistencia`) valen **un día de inasistencia**: la última de cada grupo sale como `3T` y los minutos de las tardanzas del grupo **no** se suman aparte. Las que sobran se descuentan **por sus minutos**. Con 7 tardanzas: 2 días (`3T`) y la séptima por minutos. Con 0 se desactiva.
> - La misma regla se muestra al importar la asistencia (RF-022 V10), de modo que el descuento que ve Soporte TI coincide con el del reporte.
> - Las marcaciones llegan de la importación del Excel (`origen = biometrico`), no del programa del reloj.

**Escenario — Descuento por tardanzas**
> **Dado** un docente con 7 tardanzas en el mes
> **Cuando** se genera el reporte
> **Entonces** el Anexo 04 muestra 2 días de inasistencia (`3T`) y suma solo los minutos de la séptima tardanza
