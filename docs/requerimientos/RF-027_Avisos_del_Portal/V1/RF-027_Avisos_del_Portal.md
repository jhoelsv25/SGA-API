# RF-027 · Avisos del portal público

**Versión:** 1.0
**Fecha:** 2026-12-11
**Módulo:** Institución

Administrador, Director y los demás roles que reciban el permiso `permiso.institucion.avisos_portal` pueden gestionar avisos en **Configuración → Institución → Avisos del portal público**.

El aviso usa el diseño y el escudo de la portada. El editor admite etiqueta, título, mensaje, subtítulo y hasta ocho puntos, nota, datos de contacto, imagen del catálogo de la portada y un botón opcional con texto y enlace. La migración incorpora el aviso de cierre escolar que estaba en el frontend.

Las fechas son días calendario en Lima y el último día es inclusivo. Un aviso activo puede publicarse desde una fecha futura. Cuando dos avisos activos coinciden, la portada muestra el de la fecha de inicio más reciente y, en caso de empate, el creado más recientemente. La portada determina el aviso vigente al cargarse.

### Escenario: Crear y programar un aviso

- **Dado** un Director o Administrador con permiso para editar avisos
- **Cuando** completa los campos y guarda un aviso activo
- **Entonces** SGA guarda los datos y las fechas, y registra la creación en la bitácora.

### Escenario: Validar los datos antes de publicar

- **Dado** que el editor intenta guardar un rango invertido, un botón incompleto, un enlace fuera de los formatos admitidos o una imagen fuera del catálogo
- **Cuando** el formulario envía los datos
- **Entonces** SGA devuelve el mensaje de validación y conserva los datos anteriores.

### Escenario: Mostrar el aviso vigente

- **Dado** que hay avisos activos, futuros, vencidos o desactivados
- **Cuando** una persona abre la portada sin iniciar sesión
- **Entonces** SGA devuelve como máximo un aviso activo cuya vigencia abarca la fecha de Lima
- **Y** la persona puede abrir el enlace configurado desde el modal.

### Escenario: Retirar un aviso desde Institución

- **Dado** que hay un aviso publicado
- **Cuando** quien tiene permiso desactiva el aviso y guarda
- **Entonces** el aviso sale de la portada y la edición queda en la bitácora.

### Escenario: Cerrar y volver a abrir un aviso

- **Dado** un visitante con el aviso abierto
- **Cuando** elige «Ahora no» y recarga la portada durante la misma sesión del navegador
- **Entonces** el aviso queda cerrado y puede reabrirse con su botón. Un aviso nuevo se identifica de forma independiente.
