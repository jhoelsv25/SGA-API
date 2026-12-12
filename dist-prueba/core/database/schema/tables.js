// Generado con drizzle-kit pull desde Supabase (migración 0000_init).
// Los cambios de esquema se hacen aquí y luego: pnpm db:generate && pnpm db:migrate
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get actividadAula () {
        return actividadAula;
    },
    get alertasSesionEnviadas () {
        return alertasSesionEnviadas;
    },
    get aniosAcademicos () {
        return aniosAcademicos;
    },
    get apoderados () {
        return apoderados;
    },
    get areasCurriculares () {
        return areasCurriculares;
    },
    get asistenciaNovedades () {
        return asistenciaNovedades;
    },
    get asistenciasEstudiante () {
        return asistenciasEstudiante;
    },
    get ausenciasSesion () {
        return ausenciasSesion;
    },
    get autorizacionesBimestre () {
        return autorizacionesBimestre;
    },
    get biometricoProgramacion () {
        return biometricoProgramacion;
    },
    get bitacoraAuditoria () {
        return bitacoraAuditoria;
    },
    get calendarioEventos () {
        return calendarioEventos;
    },
    get capacidadesCurriculares () {
        return capacidadesCurriculares;
    },
    get cargoRolesSugeridos () {
        return cargoRolesSugeridos;
    },
    get cargos () {
        return cargos;
    },
    get catalogoSesionOpciones () {
        return catalogoSesionOpciones;
    },
    get chatLecturas () {
        return chatLecturas;
    },
    get clavesMarcado () {
        return clavesMarcado;
    },
    get comentariosPublicacion () {
        return comentariosPublicacion;
    },
    get competenciasCurriculares () {
        return competenciasCurriculares;
    },
    get compromisosConsolidado () {
        return compromisosConsolidado;
    },
    get comunicados () {
        return comunicados;
    },
    get consolidadosDocente () {
        return consolidadosDocente;
    },
    get credenciales () {
        return credenciales;
    },
    get cursos () {
        return cursos;
    },
    get cursosSeccion () {
        return cursosSeccion;
    },
    get desempenosCurriculares () {
        return desempenosCurriculares;
    },
    get docentes () {
        return docentes;
    },
    get enfoquesAccionesObservables () {
        return enfoquesAccionesObservables;
    },
    get enfoquesTransversales () {
        return enfoquesTransversales;
    },
    get enfoquesValores () {
        return enfoquesValores;
    },
    get entregasTarea () {
        return entregasTarea;
    },
    get equiposAcceso () {
        return equiposAcceso;
    },
    get equiposAutorizados () {
        return equiposAutorizados;
    },
    get estudianteApoderados () {
        return estudianteApoderados;
    },
    get estudiantes () {
        return estudiantes;
    },
    get evidenciasAusencia () {
        return evidenciasAusencia;
    },
    get grados () {
        return grados;
    },
    get horarios () {
        return horarios;
    },
    get horariosObservaciones () {
        return horariosObservaciones;
    },
    get importacionesAsistencia () {
        return importacionesAsistencia;
    },
    get incidenciasConducta () {
        return incidenciasConducta;
    },
    get indicadoresPretest () {
        return indicadoresPretest;
    },
    get institucion () {
        return institucion;
    },
    get instrumentosObservacion () {
        return instrumentosObservacion;
    },
    get justificacionesSesionHistorial () {
        return justificacionesSesionHistorial;
    },
    get libretaAlcances () {
        return libretaAlcances;
    },
    get libretaArchivos () {
        return libretaArchivos;
    },
    get libretas () {
        return libretas;
    },
    get marcaciones () {
        return marcaciones;
    },
    get marcacionesBiometricas () {
        return marcacionesBiometricas;
    },
    get materialCambiosFecha () {
        return materialCambiosFecha;
    },
    get materialVersiones () {
        return materialVersiones;
    },
    get materiales () {
        return materiales;
    },
    get matriculas () {
        return matriculas;
    },
    get medicionesBimestre () {
        return medicionesBimestre;
    },
    get medicionesBimestreIndicadores () {
        return medicionesBimestreIndicadores;
    },
    get mensajesChat () {
        return mensajesChat;
    },
    get menus () {
        return menus;
    },
    get modulos () {
        return modulos;
    },
    get notificaciones () {
        return notificaciones;
    },
    get observacionesAula () {
        return observacionesAula;
    },
    get observacionesAulaArchivos () {
        return observacionesAulaArchivos;
    },
    get observacionesAulaCalificaciones () {
        return observacionesAulaCalificaciones;
    },
    get observacionesAulaCambios () {
        return observacionesAulaCambios;
    },
    get observacionesAulaComentarios () {
        return observacionesAulaComentarios;
    },
    get observacionesAulaCompromisos () {
        return observacionesAulaCompromisos;
    },
    get observacionesAulaNotas () {
        return observacionesAulaNotas;
    },
    get observacionesEstudiante () {
        return observacionesEstudiante;
    },
    get opcionesPregunta () {
        return opcionesPregunta;
    },
    get pendientesProyecto () {
        return pendientesProyecto;
    },
    get periodosAcademicos () {
        return periodosAcademicos;
    },
    get personaCargos () {
        return personaCargos;
    },
    get personas () {
        return personas;
    },
    get planEstudios () {
        return planEstudios;
    },
    get planificacionesComentarios () {
        return planificacionesComentarios;
    },
    get planificacionesCompetencias () {
        return planificacionesCompetencias;
    },
    get planificacionesMomentos () {
        return planificacionesMomentos;
    },
    get planificacionesSesion () {
        return planificacionesSesion;
    },
    get preguntasTarea () {
        return preguntasTarea;
    },
    get publicacionesAula () {
        return publicacionesAula;
    },
    get rolMenus () {
        return rolMenus;
    },
    get roles () {
        return roles;
    },
    get secciones () {
        return secciones;
    },
    get sesiones () {
        return sesiones;
    },
    get sesionesClase () {
        return sesionesClase;
    },
    get sesionesComentarios () {
        return sesionesComentarios;
    },
    get sesionesVerificacionAula () {
        return sesionesVerificacionAula;
    },
    get sincronizacionesBiometrico () {
        return sincronizacionesBiometrico;
    },
    get solicitudesAcceso () {
        return solicitudesAcceso;
    },
    get solicitudesKiosko () {
        return solicitudesKiosko;
    },
    get solicitudesRevisionConsolidado () {
        return solicitudesRevisionConsolidado;
    },
    get suscripcionesPush () {
        return suscripcionesPush;
    },
    get tareas () {
        return tareas;
    },
    get turnos () {
        return turnos;
    },
    get unidadesAprendizaje () {
        return unidadesAprendizaje;
    },
    get usuarioRoles () {
        return usuarioRoles;
    },
    get usuarios () {
        return usuarios;
    },
    get usuariosBiometrico () {
        return usuariosBiometrico;
    },
    get valoresCatalogo () {
        return valoresCatalogo;
    },
    get variablesSistema () {
        return variablesSistema;
    },
    get votosEncuestaMuro () {
        return votosEncuestaMuro;
    }
});
const _pgcore = require("drizzle-orm/pg-core");
const _drizzleorm = require("drizzle-orm");
const modulos = (0, _pgcore.pgTable)("modulos", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    codigo: (0, _pgcore.varchar)({
        length: 30
    }).notNull(),
    nombre: (0, _pgcore.varchar)({
        length: 50
    }).notNull(),
    icono: (0, _pgcore.varchar)({
        length: 50
    }),
    orden: (0, _pgcore.smallint)().notNull(),
    vigente: (0, _pgcore.boolean)().default(true).notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_modulos_codigo").on(table.codigo)
    ]);
const roles = (0, _pgcore.pgTable)("roles", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    nombre: (0, _pgcore.varchar)({
        length: 50
    }).notNull(),
    descripcion: (0, _pgcore.varchar)({
        length: 255
    }),
    esSistema: (0, _pgcore.boolean)("es_sistema").default(false).notNull(),
    activo: (0, _pgcore.boolean)().default(true).notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_roles_nombre").on(table.nombre)
    ]);
const menus = (0, _pgcore.pgTable)("menus", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    menuPadreId: (0, _pgcore.uuid)("menu_padre_id"),
    moduloId: (0, _pgcore.uuid)("modulo_id").notNull(),
    nombre: (0, _pgcore.varchar)({
        length: 100
    }).notNull(),
    ruta: (0, _pgcore.varchar)({
        length: 255
    }),
    icono: (0, _pgcore.varchar)({
        length: 50
    }),
    orden: (0, _pgcore.smallint)().notNull(),
    esContenedor: (0, _pgcore.boolean)("es_contenedor").default(false).notNull(),
    vigente: (0, _pgcore.boolean)().default(true).notNull(),
    /** Aplicaciones donde se muestra la opción: web, escritorio, app. */ aplicaciones: (0, _pgcore.text)().array().default((0, _drizzleorm.sql)`ARRAY['web']::text[]`).notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_menus_modulo_padre").using("btree", table.moduloId.asc().nullsLast().op("uuid_ops"), table.menuPadreId.asc().nullsLast().op("int2_ops"), table.orden.asc().nullsLast().op("uuid_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.moduloId
            ],
            foreignColumns: [
                modulos.id
            ],
            name: "fk_menus_modulo"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.menuPadreId
            ],
            foreignColumns: [
                table.id
            ],
            name: "fk_menus_padre"
        }),
        (0, _pgcore.check)("ck_menus_aplicaciones", (0, _drizzleorm.sql)`cardinality(aplicaciones) > 0 AND aplicaciones <@ ARRAY['web', 'escritorio', 'app']::text[]`),
        (0, _pgcore.check)("ck_menus_tipo", (0, _drizzleorm.sql)`(es_contenedor AND (ruta IS NULL) AND (menu_padre_id IS NULL)) OR ((NOT es_contenedor) AND (ruta IS NOT NULL) AND (menu_padre_id IS NOT NULL))`)
    ]);
const personas = (0, _pgcore.pgTable)("personas", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    tipoDocumento: (0, _pgcore.varchar)("tipo_documento", {
        length: 20
    }).default("dni").notNull(),
    numeroDocumento: (0, _pgcore.varchar)("numero_documento", {
        length: 20
    }).notNull(),
    nombres: (0, _pgcore.varchar)({
        length: 100
    }).notNull(),
    apellidoPaterno: (0, _pgcore.varchar)("apellido_paterno", {
        length: 60
    }).notNull(),
    apellidoMaterno: (0, _pgcore.varchar)("apellido_materno", {
        length: 60
    }),
    fechaNacimiento: (0, _pgcore.date)("fecha_nacimiento"),
    sexo: (0, _pgcore.char)({
        length: 1
    }).notNull(),
    direccion: (0, _pgcore.varchar)({
        length: 255
    }),
    distrito: (0, _pgcore.varchar)({
        length: 100
    }),
    telefono: (0, _pgcore.varchar)({
        length: 20
    }),
    celular: (0, _pgcore.varchar)({
        length: 20
    }),
    correo: (0, _pgcore.varchar)({
        length: 100
    }),
    fotoUrl: (0, _pgcore.varchar)("foto_url", {
        length: 255
    }),
    /** RF-022: ID de la persona en el reloj biométrico (único). */ codigoBiometrico: (0, _pgcore.varchar)("codigo_biometrico", {
        length: 20
    }),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    eliminadoEn: (0, _pgcore.timestamp)("eliminado_en", {
        precision: 0,
        mode: "string"
    })
}, (table)=>[
        (0, _pgcore.uniqueIndex)("ux_personas_codigo_biometrico").using("btree", table.codigoBiometrico.asc().nullsLast().op("text_ops")).where((0, _drizzleorm.sql)`((codigo_biometrico IS NOT NULL) AND (eliminado_en IS NULL))`),
        (0, _pgcore.index)("ix_personas_apellidos").using("btree", table.apellidoPaterno.asc().nullsLast().op("text_ops"), table.apellidoMaterno.asc().nullsLast().op("text_ops"), table.nombres.asc().nullsLast().op("text_ops")),
        (0, _pgcore.uniqueIndex)("ux_personas_correo").using("btree", table.correo.asc().nullsLast().op("text_ops")).where((0, _drizzleorm.sql)`((correo IS NOT NULL) AND (eliminado_en IS NULL))`),
        (0, _pgcore.uniqueIndex)("ux_personas_documento").using("btree", table.tipoDocumento.asc().nullsLast().op("text_ops"), table.numeroDocumento.asc().nullsLast().op("text_ops")).where((0, _drizzleorm.sql)`(eliminado_en IS NULL)`),
        (0, _pgcore.check)("ck_personas_sexo", (0, _drizzleorm.sql)`sexo = ANY (ARRAY['M'::bpchar, 'F'::bpchar])`),
        (0, _pgcore.check)("ck_personas_tipo_documento", (0, _drizzleorm.sql)`(tipo_documento)::text = ANY ((ARRAY['dni'::character varying, 'carne_extranjeria'::character varying, 'pasaporte'::character varying, 'partida_nacimiento'::character varying])::text[])`)
    ]);
const usuarios = (0, _pgcore.pgTable)("usuarios", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    personaId: (0, _pgcore.uuid)("persona_id").notNull(),
    rolId: (0, _pgcore.uuid)("rol_id").notNull(),
    nombreUsuario: (0, _pgcore.varchar)("nombre_usuario", {
        length: 50
    }).notNull(),
    contrasenaHash: (0, _pgcore.varchar)("contrasena_hash", {
        length: 255
    }).notNull(),
    debeCambiarContrasena: (0, _pgcore.boolean)("debe_cambiar_contrasena").default(true).notNull(),
    estado: (0, _pgcore.varchar)({
        length: 20
    }).default("activo").notNull(),
    intentosFallidos: (0, _pgcore.smallint)("intentos_fallidos").default(0).notNull(),
    ultimoAcceso: (0, _pgcore.timestamp)("ultimo_acceso", {
        precision: 0,
        mode: "string"
    }),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    eliminadoEn: (0, _pgcore.timestamp)("eliminado_en", {
        precision: 0,
        mode: "string"
    })
}, (table)=>[
        (0, _pgcore.uniqueIndex)("ux_usuarios_nombre_usuario").using("btree", table.nombreUsuario.asc().nullsLast().op("text_ops")).where((0, _drizzleorm.sql)`(eliminado_en IS NULL)`),
        (0, _pgcore.uniqueIndex)("ux_usuarios_persona").using("btree", table.personaId.asc().nullsLast().op("uuid_ops")).where((0, _drizzleorm.sql)`(eliminado_en IS NULL)`),
        (0, _pgcore.foreignKey)({
            columns: [
                table.personaId
            ],
            foreignColumns: [
                personas.id
            ],
            name: "fk_usuarios_persona"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.rolId
            ],
            foreignColumns: [
                roles.id
            ],
            name: "fk_usuarios_rol"
        }),
        (0, _pgcore.check)("ck_usuarios_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['activo'::character varying, 'bloqueado'::character varying, 'inactivo'::character varying])::text[])`),
        (0, _pgcore.check)("ck_usuarios_intentos", (0, _drizzleorm.sql)`intentos_fallidos >= 0`)
    ]);
const usuarioRoles = (0, _pgcore.pgTable)("usuario_roles", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    usuarioId: (0, _pgcore.uuid)("usuario_id").notNull(),
    rolId: (0, _pgcore.uuid)("rol_id").notNull(),
    esPrincipal: (0, _pgcore.boolean)("es_principal").default(false).notNull(),
    vigente: (0, _pgcore.boolean)().default(true).notNull(),
    asignadoPorId: (0, _pgcore.uuid)("asignado_por_id"),
    asignadoEn: (0, _pgcore.timestamp)("asignado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    retiradoPorId: (0, _pgcore.uuid)("retirado_por_id"),
    retiradoEn: (0, _pgcore.timestamp)("retirado_en", {
        precision: 0,
        mode: "string"
    })
}, (table)=>[
        (0, _pgcore.uniqueIndex)("ux_usuario_roles_vigente").using("btree", table.usuarioId.asc().nullsLast().op("uuid_ops"), table.rolId.asc().nullsLast().op("uuid_ops")).where((0, _drizzleorm.sql)`vigente`),
        (0, _pgcore.uniqueIndex)("ux_usuario_roles_principal").using("btree", table.usuarioId.asc().nullsLast().op("uuid_ops")).where((0, _drizzleorm.sql)`(vigente AND es_principal)`),
        (0, _pgcore.foreignKey)({
            columns: [
                table.usuarioId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_usuario_roles_usuario"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.rolId
            ],
            foreignColumns: [
                roles.id
            ],
            name: "fk_usuario_roles_rol"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.asignadoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_usuario_roles_asignado"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.retiradoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_usuario_roles_retirado"
        }),
        (0, _pgcore.check)("ck_usuario_roles_retiro", (0, _drizzleorm.sql)`vigente OR (retirado_por_id IS NOT NULL AND retirado_en IS NOT NULL)`)
    ]);
const rolMenus = (0, _pgcore.pgTable)("rol_menus", {
    rolId: (0, _pgcore.uuid)("rol_id").notNull(),
    menuId: (0, _pgcore.uuid)("menu_id").notNull(),
    asignadoPorId: (0, _pgcore.uuid)("asignado_por_id"),
    asignadoEn: (0, _pgcore.timestamp)("asignado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    // Permisos finos por opción de menú: la fila da "Ver"; estas columnas dan Crear, Editar y Eliminar (los lee SGA-NET).
    puedeCrear: (0, _pgcore.boolean)("puede_crear").default(false).notNull(),
    puedeEditar: (0, _pgcore.boolean)("puede_editar").default(false).notNull(),
    puedeEliminar: (0, _pgcore.boolean)("puede_eliminar").default(false).notNull()
}, (table)=>[
        (0, _pgcore.primaryKey)({
            columns: [
                table.rolId,
                table.menuId
            ],
            name: "pk_rol_menus"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.rolId
            ],
            foreignColumns: [
                roles.id
            ],
            name: "fk_rol_menus_rol"
        }).onDelete("cascade"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.menuId
            ],
            foreignColumns: [
                menus.id
            ],
            name: "fk_rol_menus_menu"
        }).onDelete("cascade"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.asignadoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_rol_menus_asignado"
        })
    ]);
const cargos = (0, _pgcore.pgTable)("cargos", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    nombre: (0, _pgcore.varchar)({
        length: 80
    }).notNull(),
    descripcion: (0, _pgcore.varchar)({
        length: 255
    }),
    vigente: (0, _pgcore.boolean)().default(true).notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_cargos_nombre").on(table.nombre)
    ]);
const cargoRolesSugeridos = (0, _pgcore.pgTable)("cargo_roles_sugeridos", {
    cargoId: (0, _pgcore.uuid)("cargo_id").notNull(),
    rolId: (0, _pgcore.uuid)("rol_id").notNull()
}, (table)=>[
        (0, _pgcore.primaryKey)({
            columns: [
                table.cargoId,
                table.rolId
            ],
            name: "pk_cargo_roles_sugeridos"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.cargoId
            ],
            foreignColumns: [
                cargos.id
            ],
            name: "fk_cargo_roles_cargo"
        }).onDelete("cascade"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.rolId
            ],
            foreignColumns: [
                roles.id
            ],
            name: "fk_cargo_roles_rol"
        }).onDelete("cascade")
    ]);
const personaCargos = (0, _pgcore.pgTable)("persona_cargos", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    personaId: (0, _pgcore.uuid)("persona_id").notNull(),
    cargoId: (0, _pgcore.uuid)("cargo_id").notNull(),
    fechaInicio: (0, _pgcore.date)("fecha_inicio").notNull(),
    fechaFin: (0, _pgcore.date)("fecha_fin"),
    esPrincipal: (0, _pgcore.boolean)("es_principal").default(true).notNull(),
    vigente: (0, _pgcore.boolean)().default(true).notNull(),
    registradoPorId: (0, _pgcore.uuid)("registrado_por_id"),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        // RF-002 V3: un solo cargo vigente por persona (el resto es historial)
        (0, _pgcore.uniqueIndex)("ux_persona_cargos_vigente").on(table.personaId).where((0, _drizzleorm.sql)`vigente`),
        (0, _pgcore.foreignKey)({
            columns: [
                table.personaId
            ],
            foreignColumns: [
                personas.id
            ],
            name: "fk_persona_cargos_persona"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.cargoId
            ],
            foreignColumns: [
                cargos.id
            ],
            name: "fk_persona_cargos_cargo"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.registradoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_persona_cargos_registrado"
        }),
        (0, _pgcore.check)("ck_persona_cargos_fechas", (0, _drizzleorm.sql)`fecha_fin IS NULL OR fecha_fin >= fecha_inicio`),
        (0, _pgcore.check)("ck_persona_cargos_vigente", (0, _drizzleorm.sql)`vigente OR fecha_fin IS NOT NULL`)
    ]);
const sesiones = (0, _pgcore.pgTable)("sesiones", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    usuarioId: (0, _pgcore.uuid)("usuario_id").notNull(),
    tokenHash: (0, _pgcore.varchar)("token_hash", {
        length: 128
    }).notNull(),
    direccionIp: (0, _pgcore.varchar)("direccion_ip", {
        length: 45
    }),
    navegador: (0, _pgcore.varchar)({
        length: 255
    }),
    iniciadaEn: (0, _pgcore.timestamp)("iniciada_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    ultimaActividad: (0, _pgcore.timestamp)("ultima_actividad", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    expiraEn: (0, _pgcore.timestamp)("expira_en", {
        precision: 0,
        mode: "string"
    }).notNull(),
    cerradaEn: (0, _pgcore.timestamp)("cerrada_en", {
        precision: 0,
        mode: "string"
    })
}, (table)=>[
        (0, _pgcore.index)("ix_sesiones_usuario_activas").using("btree", table.usuarioId.asc().nullsLast().op("timestamp_ops"), table.expiraEn.asc().nullsLast().op("timestamp_ops")).where((0, _drizzleorm.sql)`(cerrada_en IS NULL)`),
        (0, _pgcore.foreignKey)({
            columns: [
                table.usuarioId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_sesiones_usuario"
        }).onDelete("cascade"),
        (0, _pgcore.unique)("uq_sesiones_token").on(table.tokenHash)
    ]);
const bitacoraAuditoria = (0, _pgcore.pgTable)("bitacora_auditoria", {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: (0, _pgcore.bigint)({
        mode: "number"
    }).primaryKey().generatedAlwaysAsIdentity({
        name: "bitacora_auditoria_id_seq",
        startWith: 1,
        increment: 1,
        minValue: 1,
        cache: 1
    }),
    usuarioId: (0, _pgcore.uuid)("usuario_id"),
    accion: (0, _pgcore.varchar)({
        length: 20
    }).notNull(),
    tabla: (0, _pgcore.varchar)({
        length: 100
    }).notNull(),
    registroId: (0, _pgcore.uuid)("registro_id"),
    valorAnterior: (0, _pgcore.jsonb)("valor_anterior"),
    valorNuevo: (0, _pgcore.jsonb)("valor_nuevo"),
    direccionIp: (0, _pgcore.varchar)("direccion_ip", {
        length: 45
    }),
    registradoEn: (0, _pgcore.timestamp)("registrado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_bitacora_tabla_registro").using("btree", table.tabla.asc().nullsLast().op("text_ops"), table.registroId.asc().nullsLast().op("text_ops")),
        (0, _pgcore.index)("ix_bitacora_usuario_fecha").using("btree", table.usuarioId.asc().nullsLast().op("uuid_ops"), table.registradoEn.asc().nullsLast().op("uuid_ops")),
        (0, _pgcore.index)("ix_bitacora_auditoria_cursor").using("btree", table.registradoEn.desc().nullsLast().op("timestamp_ops"), table.id.desc().nullsLast().op("int8_ops")),
        (0, _pgcore.check)("ck_bitacora_accion", (0, _drizzleorm.sql)`(accion)::text = ANY ((ARRAY['crear'::character varying, 'actualizar'::character varying, 'eliminar'::character varying, 'iniciar_sesion'::character varying, 'cerrar_sesion'::character varying])::text[])`)
    ]);
const aniosAcademicos = (0, _pgcore.pgTable)("anios_academicos", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    anio: (0, _pgcore.smallint)().notNull(),
    nombre: (0, _pgcore.varchar)({
        length: 150
    }),
    fechaInicio: (0, _pgcore.date)("fecha_inicio").notNull(),
    fechaFin: (0, _pgcore.date)("fecha_fin").notNull(),
    estado: (0, _pgcore.varchar)({
        length: 20
    }).default("planificado").notNull(),
    reabiertoHasta: (0, _pgcore.timestamp)("reabierto_hasta", {
        precision: 0,
        mode: "string"
    }),
    motivoReapertura: (0, _pgcore.varchar)("motivo_reapertura", {
        length: 500
    }),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.uniqueIndex)("ux_anios_academicos_en_curso").using("btree", table.estado.asc().nullsLast().op("text_ops")).where((0, _drizzleorm.sql)`((estado)::text = 'en_curso'::text)`),
        (0, _pgcore.unique)("uq_anios_academicos_anio").on(table.anio),
        (0, _pgcore.check)("ck_anios_academicos_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['planificado'::character varying, 'en_curso'::character varying, 'cerrado'::character varying, 'reabierto'::character varying])::text[])`),
        (0, _pgcore.check)("ck_anios_academicos_fechas", (0, _drizzleorm.sql)`fecha_fin > fecha_inicio`),
        (0, _pgcore.check)("ck_anios_academicos_reapertura", (0, _drizzleorm.sql)`((estado)::text <> 'reabierto'::text) OR ((reabierto_hasta IS NOT NULL) AND (motivo_reapertura IS NOT NULL))`)
    ]);
const periodosAcademicos = (0, _pgcore.pgTable)("periodos_academicos", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    anioAcademicoId: (0, _pgcore.uuid)("anio_academico_id").notNull(),
    numero: (0, _pgcore.smallint)().notNull(),
    nombre: (0, _pgcore.varchar)({
        length: 50
    }).notNull(),
    tipo: (0, _pgcore.varchar)({
        length: 20
    }).notNull(),
    fechaInicio: (0, _pgcore.date)("fecha_inicio").notNull(),
    fechaFin: (0, _pgcore.date)("fecha_fin").notNull(),
    estado: (0, _pgcore.varchar)({
        length: 20
    }).default("planificado").notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.foreignKey)({
            columns: [
                table.anioAcademicoId
            ],
            foreignColumns: [
                aniosAcademicos.id
            ],
            name: "fk_periodos_academicos_anio"
        }).onDelete("cascade"),
        (0, _pgcore.unique)("uq_periodos_academicos_numero").on(table.anioAcademicoId, table.numero),
        (0, _pgcore.uniqueIndex)("ux_periodos_academicos_en_curso").on(table.anioAcademicoId).where((0, _drizzleorm.sql)`((estado)::text = 'en_curso'::text)`),
        (0, _pgcore.check)("ck_periodos_academicos_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['planificado'::character varying, 'en_curso'::character varying, 'cerrado'::character varying])::text[])`),
        (0, _pgcore.check)("ck_periodos_academicos_fechas", (0, _drizzleorm.sql)`fecha_fin > fecha_inicio`),
        (0, _pgcore.check)("ck_periodos_academicos_tipo", (0, _drizzleorm.sql)`(tipo)::text = ANY ((ARRAY['bimestre'::character varying, 'trimestre'::character varying, 'semestre'::character varying])::text[])`)
    ]);
const calendarioEventos = (0, _pgcore.pgTable)("calendario_eventos", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    anioAcademicoId: (0, _pgcore.uuid)("anio_academico_id").notNull(),
    titulo: (0, _pgcore.varchar)({
        length: 150
    }).notNull(),
    descripcion: (0, _pgcore.varchar)({
        length: 500
    }),
    tipo: (0, _pgcore.varchar)({
        length: 30
    }).notNull(),
    fechaInicio: (0, _pgcore.date)("fecha_inicio").notNull(),
    fechaFin: (0, _pgcore.date)("fecha_fin").notNull(),
    suspendeClases: (0, _pgcore.boolean)("suspende_clases").default(false).notNull(),
    /** Aunque no haya clases, docentes y auxiliares trabajan (semanas de gestión). */ personalLabora: (0, _pgcore.boolean)("personal_labora").default(false).notNull(),
    creadoPorId: (0, _pgcore.uuid)("creado_por_id"),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_calendario_eventos_fechas").using("btree", table.fechaInicio.asc().nullsLast().op("date_ops"), table.fechaFin.asc().nullsLast().op("date_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.anioAcademicoId
            ],
            foreignColumns: [
                aniosAcademicos.id
            ],
            name: "fk_calendario_eventos_anio"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.creadoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_calendario_eventos_usuario"
        }),
        (0, _pgcore.check)("ck_calendario_eventos_fechas", (0, _drizzleorm.sql)`fecha_fin >= fecha_inicio`)
    ]);
const grados = (0, _pgcore.pgTable)("grados", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    numero: (0, _pgcore.smallint)().notNull(),
    nombre: (0, _pgcore.varchar)({
        length: 50
    }).notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    eliminadoEn: (0, _pgcore.timestamp)("eliminado_en", {
        precision: 0,
        mode: "string"
    })
}, (table)=>[
        (0, _pgcore.uniqueIndex)("ux_grados_numero").using("btree", table.numero.asc().nullsLast().op("int2_ops")).where((0, _drizzleorm.sql)`(eliminado_en IS NULL)`),
        (0, _pgcore.check)("ck_grados_numero", (0, _drizzleorm.sql)`(numero >= 1) AND (numero <= 5)`)
    ]);
const planEstudios = (0, _pgcore.pgTable)("plan_estudios", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    gradoId: (0, _pgcore.uuid)("grado_id").notNull(),
    cursoId: (0, _pgcore.uuid)("curso_id").notNull(),
    horasSemanales: (0, _pgcore.smallint)("horas_semanales").notNull(),
    activo: (0, _pgcore.boolean)().default(true).notNull()
}, (table)=>[
        (0, _pgcore.foreignKey)({
            columns: [
                table.cursoId
            ],
            foreignColumns: [
                cursos.id
            ],
            name: "fk_plan_estudios_curso"
        }).onDelete("cascade"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.gradoId
            ],
            foreignColumns: [
                grados.id
            ],
            name: "fk_plan_estudios_grado"
        }).onDelete("cascade"),
        (0, _pgcore.unique)("uq_plan_estudios_grado_curso").on(table.gradoId, table.cursoId),
        (0, _pgcore.check)("ck_plan_estudios_horas", (0, _drizzleorm.sql)`horas_semanales > 0`)
    ]);
const cursos = (0, _pgcore.pgTable)("cursos", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    codigo: (0, _pgcore.varchar)({
        length: 20
    }).notNull(),
    nombre: (0, _pgcore.varchar)({
        length: 100
    }).notNull(),
    areaCurricular: (0, _pgcore.varchar)("area_curricular", {
        length: 30
    }).notNull(),
    descripcion: (0, _pgcore.varchar)({
        length: 500
    }),
    colorHex: (0, _pgcore.char)("color_hex", {
        length: 7
    }),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    eliminadoEn: (0, _pgcore.timestamp)("eliminado_en", {
        precision: 0,
        mode: "string"
    })
}, (table)=>[
        (0, _pgcore.uniqueIndex)("ux_cursos_codigo").using("btree", table.codigo.asc().nullsLast().op("text_ops")).where((0, _drizzleorm.sql)`(eliminado_en IS NULL)`),
        (0, _pgcore.check)("ck_cursos_area", (0, _drizzleorm.sql)`(area_curricular)::text = ANY ((ARRAY['matematica'::character varying, 'comunicacion'::character varying, 'quechua'::character varying, 'ingles'::character varying, 'arte_cultura'::character varying, 'ciencias_sociales'::character varying, 'dpcc'::character varying, 'educacion_fisica'::character varying, 'educacion_religiosa'::character varying, 'ciencia_tecnologia'::character varying, 'ept'::character varying, 'taller'::character varying, 'tutoria'::character varying])::text[])`),
        (0, _pgcore.check)("ck_cursos_color", (0, _drizzleorm.sql)`(color_hex IS NULL) OR (color_hex ~ '^#[0-9A-Fa-f]{6}$'::text)`)
    ]);
const docentes = (0, _pgcore.pgTable)("docentes", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    personaId: (0, _pgcore.uuid)("persona_id").notNull(),
    codigo: (0, _pgcore.varchar)({
        length: 20
    }).notNull(),
    especialidad: (0, _pgcore.varchar)({
        length: 100
    }),
    tituloProfesional: (0, _pgcore.varchar)("titulo_profesional", {
        length: 150
    }),
    tipoContrato: (0, _pgcore.varchar)("tipo_contrato", {
        length: 20
    }).notNull(),
    jornadaHoras: (0, _pgcore.smallint)("jornada_horas").default(30).notNull(),
    fechaIngreso: (0, _pgcore.date)("fecha_ingreso").notNull(),
    fechaCese: (0, _pgcore.date)("fecha_cese"),
    estado: (0, _pgcore.varchar)({
        length: 20
    }).default("activo").notNull(),
    firmaUrl: (0, _pgcore.varchar)("firma_url", {
        length: 255
    }),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    eliminadoEn: (0, _pgcore.timestamp)("eliminado_en", {
        precision: 0,
        mode: "string"
    })
}, (table)=>[
        (0, _pgcore.uniqueIndex)("ux_docentes_codigo").using("btree", table.codigo.asc().nullsLast().op("text_ops")).where((0, _drizzleorm.sql)`(eliminado_en IS NULL)`),
        (0, _pgcore.uniqueIndex)("ux_docentes_persona").using("btree", table.personaId.asc().nullsLast().op("uuid_ops")).where((0, _drizzleorm.sql)`(eliminado_en IS NULL)`),
        (0, _pgcore.foreignKey)({
            columns: [
                table.personaId
            ],
            foreignColumns: [
                personas.id
            ],
            name: "fk_docentes_persona"
        }),
        (0, _pgcore.check)("ck_docentes_contrato", (0, _drizzleorm.sql)`(tipo_contrato)::text = ANY ((ARRAY['nombrado'::character varying, 'contratado'::character varying, 'destacado'::character varying, 'encargado'::character varying, 'practicante'::character varying])::text[])`),
        (0, _pgcore.check)("ck_docentes_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['activo'::character varying, 'licencia'::character varying, 'cesado'::character varying])::text[])`),
        (0, _pgcore.check)("ck_docentes_fechas", (0, _drizzleorm.sql)`(fecha_cese IS NULL) OR (fecha_cese >= fecha_ingreso)`),
        (0, _pgcore.check)("ck_docentes_jornada", (0, _drizzleorm.sql)`jornada_horas = ANY (ARRAY[20, 24, 30, 40])`)
    ]);
const estudiantes = (0, _pgcore.pgTable)("estudiantes", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    personaId: (0, _pgcore.uuid)("persona_id").notNull(),
    codigo: (0, _pgcore.varchar)({
        length: 20
    }).notNull(),
    fechaIngreso: (0, _pgcore.date)("fecha_ingreso").notNull(),
    lenguaMaterna: (0, _pgcore.varchar)("lengua_materna", {
        length: 50
    }),
    religion: (0, _pgcore.varchar)({
        length: 50
    }),
    tieneDiscapacidad: (0, _pgcore.boolean)("tiene_discapacidad").default(false).notNull(),
    detalleDiscapacidad: (0, _pgcore.varchar)("detalle_discapacidad", {
        length: 255
    }),
    grupoSanguineo: (0, _pgcore.varchar)("grupo_sanguineo", {
        length: 5
    }),
    alergias: (0, _pgcore.varchar)({
        length: 255
    }),
    condicionesMedicas: (0, _pgcore.varchar)("condiciones_medicas", {
        length: 500
    }),
    seguroSalud: (0, _pgcore.varchar)("seguro_salud", {
        length: 100
    }),
    estado: (0, _pgcore.varchar)({
        length: 20
    }).default("activo").notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    eliminadoEn: (0, _pgcore.timestamp)("eliminado_en", {
        precision: 0,
        mode: "string"
    })
}, (table)=>[
        (0, _pgcore.uniqueIndex)("ux_estudiantes_codigo").using("btree", table.codigo.asc().nullsLast().op("text_ops")).where((0, _drizzleorm.sql)`(eliminado_en IS NULL)`),
        (0, _pgcore.uniqueIndex)("ux_estudiantes_persona").using("btree", table.personaId.asc().nullsLast().op("uuid_ops")).where((0, _drizzleorm.sql)`(eliminado_en IS NULL)`),
        (0, _pgcore.foreignKey)({
            columns: [
                table.personaId
            ],
            foreignColumns: [
                personas.id
            ],
            name: "fk_estudiantes_persona"
        }),
        (0, _pgcore.check)("ck_estudiantes_discapacidad", (0, _drizzleorm.sql)`tiene_discapacidad OR (detalle_discapacidad IS NULL)`),
        (0, _pgcore.check)("ck_estudiantes_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['activo'::character varying, 'retirado'::character varying, 'trasladado'::character varying, 'egresado'::character varying])::text[])`)
    ]);
const apoderados = (0, _pgcore.pgTable)("apoderados", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    personaId: (0, _pgcore.uuid)("persona_id").notNull(),
    ocupacion: (0, _pgcore.varchar)({
        length: 100
    }),
    centroLaboral: (0, _pgcore.varchar)("centro_laboral", {
        length: 150
    }),
    telefonoLaboral: (0, _pgcore.varchar)("telefono_laboral", {
        length: 20
    }),
    gradoInstruccion: (0, _pgcore.varchar)("grado_instruccion", {
        length: 20
    }),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    eliminadoEn: (0, _pgcore.timestamp)("eliminado_en", {
        precision: 0,
        mode: "string"
    })
}, (table)=>[
        (0, _pgcore.uniqueIndex)("ux_apoderados_persona").using("btree", table.personaId.asc().nullsLast().op("uuid_ops")).where((0, _drizzleorm.sql)`(eliminado_en IS NULL)`),
        (0, _pgcore.foreignKey)({
            columns: [
                table.personaId
            ],
            foreignColumns: [
                personas.id
            ],
            name: "fk_apoderados_persona"
        })
    ]);
const credenciales = (0, _pgcore.pgTable)("credenciales", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    personaId: (0, _pgcore.uuid)("persona_id").notNull(),
    codigo: (0, _pgcore.varchar)({
        length: 50
    }).notNull(),
    pinHash: (0, _pgcore.varchar)("pin_hash", {
        length: 128
    }),
    activa: (0, _pgcore.boolean)().default(true).notNull(),
    emitidaEn: (0, _pgcore.timestamp)("emitida_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    venceEn: (0, _pgcore.date)("vence_en"),
    anuladaEn: (0, _pgcore.timestamp)("anulada_en", {
        precision: 0,
        mode: "string"
    }),
    motivoAnulacion: (0, _pgcore.varchar)("motivo_anulacion", {
        length: 255
    }),
    // RF-010 V8: bloqueo temporal por PIN errado
    intentosFallidos: (0, _pgcore.smallint)("intentos_fallidos").default(0).notNull(),
    bloqueadaHasta: (0, _pgcore.timestamp)("bloqueada_hasta", {
        precision: 0,
        withTimezone: true,
        mode: "string"
    })
}, (table)=>[
        (0, _pgcore.uniqueIndex)("ux_credenciales_codigo_activa").using("btree", table.codigo.asc().nullsLast().op("text_ops")).where((0, _drizzleorm.sql)`activa`),
        (0, _pgcore.uniqueIndex)("ux_credenciales_persona_activa").using("btree", table.personaId.asc().nullsLast().op("uuid_ops")).where((0, _drizzleorm.sql)`activa`),
        (0, _pgcore.foreignKey)({
            columns: [
                table.personaId
            ],
            foreignColumns: [
                personas.id
            ],
            name: "fk_credenciales_persona"
        }).onDelete("cascade"),
        (0, _pgcore.check)("ck_credenciales_anulacion", (0, _drizzleorm.sql)`activa OR (anulada_en IS NOT NULL)`)
    ]);
const secciones = (0, _pgcore.pgTable)("secciones", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    anioAcademicoId: (0, _pgcore.uuid)("anio_academico_id").notNull(),
    gradoId: (0, _pgcore.uuid)("grado_id").notNull(),
    tutorId: (0, _pgcore.uuid)("tutor_id"),
    nombre: (0, _pgcore.varchar)({
        length: 10
    }).notNull(),
    aula: (0, _pgcore.varchar)({
        length: 50
    }),
    vacantes: (0, _pgcore.smallint)().notNull(),
    estado: (0, _pgcore.varchar)({
        length: 20
    }).default("activa").notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.foreignKey)({
            columns: [
                table.anioAcademicoId
            ],
            foreignColumns: [
                aniosAcademicos.id
            ],
            name: "fk_secciones_anio"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.gradoId
            ],
            foreignColumns: [
                grados.id
            ],
            name: "fk_secciones_grado"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.tutorId
            ],
            foreignColumns: [
                docentes.id
            ],
            name: "fk_secciones_tutor"
        }),
        (0, _pgcore.unique)("uq_secciones_id_anio").on(table.id, table.anioAcademicoId),
        (0, _pgcore.unique)("uq_secciones_grado_nombre").on(table.anioAcademicoId, table.gradoId, table.nombre),
        (0, _pgcore.check)("ck_secciones_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['activa'::character varying, 'cerrada'::character varying])::text[])`),
        (0, _pgcore.check)("ck_secciones_vacantes", (0, _drizzleorm.sql)`vacantes > 0`)
    ]);
const cursosSeccion = (0, _pgcore.pgTable)("cursos_seccion", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    seccionId: (0, _pgcore.uuid)("seccion_id").notNull(),
    cursoId: (0, _pgcore.uuid)("curso_id").notNull(),
    docenteId: (0, _pgcore.uuid)("docente_id"),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_cursos_seccion_docente").using("btree", table.docenteId.asc().nullsLast().op("uuid_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.cursoId
            ],
            foreignColumns: [
                cursos.id
            ],
            name: "fk_cursos_seccion_curso"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.docenteId
            ],
            foreignColumns: [
                docentes.id
            ],
            name: "fk_cursos_seccion_docente"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.seccionId
            ],
            foreignColumns: [
                secciones.id
            ],
            name: "fk_cursos_seccion_seccion"
        }),
        (0, _pgcore.unique)("uq_cursos_seccion_seccion_curso").on(table.seccionId, table.cursoId)
    ]);
const horarios = (0, _pgcore.pgTable)("horarios", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    seccionId: (0, _pgcore.uuid)("seccion_id").notNull(),
    cursoSeccionId: (0, _pgcore.uuid)("curso_seccion_id"),
    diaSemana: (0, _pgcore.smallint)("dia_semana").notNull(),
    horaInicio: (0, _pgcore.time)("hora_inicio", {
        precision: 0
    }).notNull(),
    horaFin: (0, _pgcore.time)("hora_fin", {
        precision: 0
    }).notNull(),
    tipoBloque: (0, _pgcore.varchar)("tipo_bloque", {
        length: 10
    }).default("clase").notNull(),
    aula: (0, _pgcore.varchar)({
        length: 50
    }),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_horarios_curso_seccion").using("btree", table.cursoSeccionId.asc().nullsLast().op("uuid_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.cursoSeccionId
            ],
            foreignColumns: [
                cursosSeccion.id
            ],
            name: "fk_horarios_curso_seccion"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.seccionId
            ],
            foreignColumns: [
                secciones.id
            ],
            name: "fk_horarios_seccion"
        }),
        (0, _pgcore.unique)("uq_horarios_bloque").on(table.seccionId, table.diaSemana, table.horaInicio),
        (0, _pgcore.check)("ck_horarios_dia", (0, _drizzleorm.sql)`(dia_semana >= 1) AND (dia_semana <= 7)`),
        (0, _pgcore.check)("ck_horarios_horas", (0, _drizzleorm.sql)`hora_fin > hora_inicio`),
        (0, _pgcore.check)("ck_horarios_tipo", (0, _drizzleorm.sql)`(((tipo_bloque)::text = 'clase'::text) AND (curso_seccion_id IS NOT NULL)) OR (((tipo_bloque)::text = 'receso'::text) AND (curso_seccion_id IS NULL))`)
    ]);
const matriculas = (0, _pgcore.pgTable)("matriculas", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    estudianteId: (0, _pgcore.uuid)("estudiante_id").notNull(),
    seccionId: (0, _pgcore.uuid)("seccion_id").notNull(),
    anioAcademicoId: (0, _pgcore.uuid)("anio_academico_id").notNull(),
    codigo: (0, _pgcore.varchar)({
        length: 20
    }).notNull(),
    fechaMatricula: (0, _pgcore.date)("fecha_matricula").notNull(),
    tipo: (0, _pgcore.varchar)({
        length: 20
    }).notNull(),
    estado: (0, _pgcore.varchar)({
        length: 20
    }).default("matriculado").notNull(),
    esRepitente: (0, _pgcore.boolean)("es_repitente").default(false).notNull(),
    colegioProcedencia: (0, _pgcore.varchar)("colegio_procedencia", {
        length: 150
    }),
    fechaRetiro: (0, _pgcore.date)("fecha_retiro"),
    motivoRetiro: (0, _pgcore.varchar)("motivo_retiro", {
        length: 255
    }),
    observaciones: (0, _pgcore.varchar)({
        length: 500
    }),
    registradoPorId: (0, _pgcore.uuid)("registrado_por_id"),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_matriculas_seccion_estado").using("btree", table.seccionId.asc().nullsLast().op("text_ops"), table.estado.asc().nullsLast().op("uuid_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.estudianteId
            ],
            foreignColumns: [
                estudiantes.id
            ],
            name: "fk_matriculas_estudiante"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.registradoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_matriculas_registrado_por"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.seccionId,
                table.anioAcademicoId
            ],
            foreignColumns: [
                secciones.id,
                secciones.anioAcademicoId
            ],
            name: "fk_matriculas_seccion"
        }),
        (0, _pgcore.unique)("uq_matriculas_estudiante_anio").on(table.estudianteId, table.anioAcademicoId),
        (0, _pgcore.unique)("uq_matriculas_codigo").on(table.codigo),
        (0, _pgcore.check)("ck_matriculas_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['matriculado'::character varying, 'retirado'::character varying, 'trasladado'::character varying, 'culminado'::character varying])::text[])`),
        (0, _pgcore.check)("ck_matriculas_retiro", (0, _drizzleorm.sql)`((estado)::text <> ALL ((ARRAY['retirado'::character varying, 'trasladado'::character varying])::text[])) OR (fecha_retiro IS NOT NULL)`),
        (0, _pgcore.check)("ck_matriculas_tipo", (0, _drizzleorm.sql)`(tipo)::text = ANY ((ARRAY['nuevo'::character varying, 'continuador'::character varying, 'traslado'::character varying])::text[])`)
    ]);
const libretas = (0, _pgcore.pgTable)("libretas", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    matriculaId: (0, _pgcore.uuid)("matricula_id").notNull(),
    periodoId: (0, _pgcore.uuid)("periodo_id").notNull(),
    fechaLimite: (0, _pgcore.date)("fecha_limite").notNull(),
    archivoUrl: (0, _pgcore.varchar)("archivo_url", {
        length: 500
    }),
    codigoLeido: (0, _pgcore.varchar)("codigo_leido", {
        length: 20
    }),
    subidoPorId: (0, _pgcore.uuid)("subido_por_id"),
    subidoEn: (0, _pgcore.timestamp)("subido_en", {
        precision: 0,
        mode: "string"
    }),
    estado: (0, _pgcore.varchar)({
        length: 20
    }).default("pendiente").notNull(),
    vistoEn: (0, _pgcore.timestamp)("visto_en", {
        precision: 0,
        mode: "string"
    }),
    vistoPorId: (0, _pgcore.uuid)("visto_por_id"),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_libretas_periodo_estado").using("btree", table.periodoId.asc().nullsLast().op("text_ops"), table.estado.asc().nullsLast().op("uuid_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.matriculaId
            ],
            foreignColumns: [
                matriculas.id
            ],
            name: "fk_libretas_matricula"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.periodoId
            ],
            foreignColumns: [
                periodosAcademicos.id
            ],
            name: "fk_libretas_periodo"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.subidoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_libretas_subido_por"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.vistoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_libretas_visto_por"
        }),
        (0, _pgcore.unique)("uq_libretas_matricula_periodo").on(table.matriculaId, table.periodoId),
        (0, _pgcore.check)("ck_libretas_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['pendiente'::character varying, 'a_tiempo'::character varying, 'fuera_de_plazo'::character varying])::text[])`),
        (0, _pgcore.check)("ck_libretas_subida", (0, _drizzleorm.sql)`(((estado)::text = 'pendiente'::text) AND (archivo_url IS NULL) AND (subido_en IS NULL)) OR (((estado)::text <> 'pendiente'::text) AND (archivo_url IS NOT NULL) AND (subido_en IS NOT NULL) AND (subido_por_id IS NOT NULL))`),
        (0, _pgcore.check)("ck_libretas_visto", (0, _drizzleorm.sql)`(visto_en IS NULL) OR (subido_en IS NOT NULL)`)
    ]);
const libretaArchivos = (0, _pgcore.pgTable)("libreta_archivos", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    libretaId: (0, _pgcore.uuid)("libreta_id").notNull(),
    nombreOriginal: (0, _pgcore.varchar)("nombre_original", {
        length: 255
    }).notNull(),
    archivoUrl: (0, _pgcore.varchar)("archivo_url", {
        length: 500
    }).notNull(),
    tamanoBytes: (0, _pgcore.integer)("tamano_bytes").notNull(),
    asignacion: (0, _pgcore.varchar)({
        length: 20
    }).notNull(),
    vigente: (0, _pgcore.boolean)().default(true).notNull(),
    motivo: (0, _pgcore.varchar)({
        length: 500
    }),
    subidoPorId: (0, _pgcore.uuid)("subido_por_id").notNull(),
    subidoEn: (0, _pgcore.timestamp)("subido_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_libreta_archivos_libreta").using("btree", table.libretaId.asc().nullsLast().op("uuid_ops")),
        (0, _pgcore.uniqueIndex)("ux_libreta_archivos_vigente").on(table.libretaId).where((0, _drizzleorm.sql)`vigente`),
        (0, _pgcore.foreignKey)({
            columns: [
                table.libretaId
            ],
            foreignColumns: [
                libretas.id
            ],
            name: "fk_libreta_archivos_libreta"
        }).onDelete("cascade"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.subidoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_libreta_archivos_subido_por"
        }),
        (0, _pgcore.check)("ck_libreta_archivos_asignacion", (0, _drizzleorm.sql)`(asignacion)::text = ANY ((ARRAY['automatica'::character varying, 'manual'::character varying])::text[])`),
        (0, _pgcore.check)("ck_libreta_archivos_tamano", (0, _drizzleorm.sql)`tamano_bytes > 0`)
    ]);
const libretaAlcances = (0, _pgcore.pgTable)("libreta_alcances", {
    rolId: (0, _pgcore.uuid)("rol_id").primaryKey().notNull(),
    alcance: (0, _pgcore.varchar)({
        length: 20
    }).notNull(),
    actualizadoPorId: (0, _pgcore.uuid)("actualizado_por_id"),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.foreignKey)({
            columns: [
                table.rolId
            ],
            foreignColumns: [
                roles.id
            ],
            name: "fk_libreta_alcances_rol"
        }).onDelete("cascade"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.actualizadoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_libreta_alcances_actualizado_por"
        }),
        (0, _pgcore.check)("ck_libreta_alcances_alcance", (0, _drizzleorm.sql)`(alcance)::text = ANY ((ARRAY['tutoria'::character varying, 'mis_secciones'::character varying, 'colegio'::character varying])::text[])`)
    ]);
const asistenciasEstudiante = (0, _pgcore.pgTable)("asistencias_estudiante", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    matriculaId: (0, _pgcore.uuid)("matricula_id").notNull(),
    cursoSeccionId: (0, _pgcore.uuid)("curso_seccion_id").notNull(),
    fecha: (0, _pgcore.date)().notNull(),
    estado: (0, _pgcore.varchar)({
        length: 20
    }).notNull(),
    justificacion: (0, _pgcore.varchar)({
        length: 500
    }),
    documentoUrl: (0, _pgcore.varchar)("documento_url", {
        length: 255
    }),
    registradoPorId: (0, _pgcore.uuid)("registrado_por_id"),
    registradoEn: (0, _pgcore.timestamp)("registrado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_asistencias_estudiante_curso_fecha").using("btree", table.cursoSeccionId.asc().nullsLast().op("date_ops"), table.fecha.asc().nullsLast().op("uuid_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.cursoSeccionId
            ],
            foreignColumns: [
                cursosSeccion.id
            ],
            name: "fk_asistencias_estudiante_curso_seccion"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.matriculaId
            ],
            foreignColumns: [
                matriculas.id
            ],
            name: "fk_asistencias_estudiante_matricula"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.registradoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_asistencias_estudiante_registrado_por"
        }),
        (0, _pgcore.unique)("uq_asistencias_estudiante").on(table.matriculaId, table.cursoSeccionId, table.fecha),
        (0, _pgcore.check)("ck_asistencias_estudiante_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['presente'::character varying, 'tardanza'::character varying, 'falta'::character varying, 'falta_justificada'::character varying])::text[])`),
        (0, _pgcore.check)("ck_asistencias_estudiante_justif", (0, _drizzleorm.sql)`((estado)::text <> 'falta_justificada'::text) OR (justificacion IS NOT NULL)`)
    ]);
const marcaciones = (0, _pgcore.pgTable)("marcaciones", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    personaId: (0, _pgcore.uuid)("persona_id").notNull(),
    credencialId: (0, _pgcore.uuid)("credencial_id"),
    turnoId: (0, _pgcore.uuid)("turno_id"),
    tipo: (0, _pgcore.varchar)({
        length: 10
    }).notNull(),
    fechaHora: (0, _pgcore.timestamp)("fecha_hora", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    origen: (0, _pgcore.varchar)({
        length: 10
    }).notNull(),
    resultado: (0, _pgcore.varchar)({
        length: 20
    }).notNull(),
    minutosTardanza: (0, _pgcore.smallint)("minutos_tardanza").default(0).notNull(),
    latitud: (0, _pgcore.numeric)({
        precision: 10,
        scale: 7
    }),
    longitud: (0, _pgcore.numeric)({
        precision: 10,
        scale: 7
    }),
    dentroGeocerca: (0, _pgcore.boolean)("dentro_geocerca"),
    justificada: (0, _pgcore.boolean)().default(false).notNull(),
    motivoJustificacion: (0, _pgcore.varchar)("motivo_justificacion", {
        length: 500
    }),
    justificadaPorId: (0, _pgcore.uuid)("justificada_por_id"),
    justificadaEn: (0, _pgcore.timestamp)("justificada_en", {
        precision: 0,
        mode: "string"
    }),
    observacion: (0, _pgcore.varchar)({
        length: 500
    }),
    registradaPorId: (0, _pgcore.uuid)("registrada_por_id"),
    /** Equipo (reloj biométrico o kiosko) donde se hizo la marcación. */ equipoId: (0, _pgcore.uuid)("equipo_id"),
    /** Código único de la computadora kiosko donde se marcó; no cambia aunque se renombre. */ equipoCodigo: (0, _pgcore.varchar)("equipo_codigo", {
        length: 20
    }),
    /** RF-022 V10: importación del Excel del reloj que generó la marcación (null si no vino de ahí). */ importacionId: (0, _pgcore.uuid)("importacion_id")
}, (table)=>[
        (0, _pgcore.index)("ix_marcaciones_importacion").using("btree", table.importacionId.asc().nullsLast()),
        (0, _pgcore.foreignKey)({
            columns: [
                table.importacionId
            ],
            foreignColumns: [
                importacionesAsistencia.id
            ],
            name: "fk_marcaciones_importacion"
        }),
        (0, _pgcore.uniqueIndex)("ux_marcaciones_biometrico_persona_hora").using("btree", table.personaId.asc().nullsLast().op("uuid_ops"), table.fechaHora.asc().nullsLast().op("timestamp_ops")).where((0, _drizzleorm.sql)`((origen)::text = 'biometrico'::text)`),
        (0, _pgcore.foreignKey)({
            columns: [
                table.equipoId
            ],
            foreignColumns: [
                equiposAutorizados.id
            ],
            name: "fk_marcaciones_equipo"
        }),
        (0, _pgcore.index)("ix_marcaciones_fecha").using("btree", table.fechaHora.asc().nullsLast().op("timestamp_ops")),
        (0, _pgcore.index)("ix_marcaciones_persona_fecha").using("btree", table.personaId.asc().nullsLast().op("timestamp_ops"), table.fechaHora.asc().nullsLast().op("timestamp_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.credencialId
            ],
            foreignColumns: [
                credenciales.id
            ],
            name: "fk_marcaciones_credencial"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.justificadaPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_marcaciones_justificada_por"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.registradaPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_marcaciones_registrada_por"
        }),
        (0, _pgcore.check)("ck_marcaciones_manual", (0, _drizzleorm.sql)`((origen)::text <> 'manual'::text) OR ((observacion IS NOT NULL) AND (registrada_por_id IS NOT NULL))`),
        (0, _pgcore.foreignKey)({
            columns: [
                table.personaId
            ],
            foreignColumns: [
                personas.id
            ],
            name: "fk_marcaciones_persona"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.turnoId
            ],
            foreignColumns: [
                turnos.id
            ],
            name: "fk_marcaciones_turno"
        }),
        (0, _pgcore.check)("ck_marcaciones_justificacion", (0, _drizzleorm.sql)`(NOT justificada) OR ((motivo_justificacion IS NOT NULL) AND (justificada_por_id IS NOT NULL) AND (justificada_en IS NOT NULL))`),
        (0, _pgcore.check)("ck_marcaciones_minutos", (0, _drizzleorm.sql)`minutos_tardanza >= 0`),
        (0, _pgcore.check)("ck_marcaciones_origen", (0, _drizzleorm.sql)`(origen)::text = ANY ((ARRAY['kiosko'::character varying, 'intranet'::character varying, 'manual'::character varying, 'biometrico'::character varying])::text[])`),
        (0, _pgcore.check)("ck_marcaciones_resultado", (0, _drizzleorm.sql)`(resultado)::text = ANY ((ARRAY['puntual'::character varying, 'tardanza'::character varying, 'salida_anticipada'::character varying, 'fuera_de_turno'::character varying])::text[])`),
        (0, _pgcore.check)("ck_marcaciones_tipo", (0, _drizzleorm.sql)`(tipo)::text = ANY ((ARRAY['entrada'::character varying, 'salida'::character varying])::text[])`)
    ]);
const importacionesAsistencia = (0, _pgcore.pgTable)("importaciones_asistencia", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    codigo: (0, _pgcore.varchar)({
        length: 30
    }).notNull(),
    periodoDesde: (0, _pgcore.date)("periodo_desde").notNull(),
    periodoHasta: (0, _pgcore.date)("periodo_hasta").notNull(),
    estado: (0, _pgcore.varchar)({
        length: 15
    }).default("borrador").notNull(),
    nombreArchivo: (0, _pgcore.varchar)("nombre_archivo", {
        length: 255
    }).notNull(),
    archivoUrl: (0, _pgcore.varchar)("archivo_url", {
        length: 500
    }),
    hoja: (0, _pgcore.varchar)({
        length: 100
    }).notNull(),
    datos: (0, _pgcore.jsonb)().notNull(),
    creadaPorId: (0, _pgcore.uuid)("creada_por_id").notNull(),
    creadaEn: (0, _pgcore.timestamp)("creada_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    confirmadaPorId: (0, _pgcore.uuid)("confirmada_por_id"),
    confirmadaEn: (0, _pgcore.timestamp)("confirmada_en", {
        precision: 0,
        mode: "string"
    }),
    cerradaPorId: (0, _pgcore.uuid)("cerrada_por_id"),
    cerradaEn: (0, _pgcore.timestamp)("cerrada_en", {
        precision: 0,
        mode: "string"
    })
}, (table)=>[
        (0, _pgcore.uniqueIndex)("ux_importaciones_asistencia_codigo").on(table.codigo),
        (0, _pgcore.index)("ix_importaciones_asistencia_periodo").on(table.periodoDesde, table.estado),
        (0, _pgcore.foreignKey)({
            columns: [
                table.creadaPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_importaciones_asistencia_creada_por"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.confirmadaPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_importaciones_asistencia_confirmada_por"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.cerradaPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_importaciones_asistencia_cerrada_por"
        }),
        (0, _pgcore.check)("ck_importaciones_asistencia_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['borrador'::character varying, 'confirmada'::character varying, 'cerrada'::character varying, 'reemplazada'::character varying])::text[])`),
        (0, _pgcore.check)("ck_importaciones_asistencia_periodo", (0, _drizzleorm.sql)`periodo_hasta >= periodo_desde`)
    ]);
const marcacionesBiometricas = (0, _pgcore.pgTable)("marcaciones_biometricas", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    relojSerie: (0, _pgcore.varchar)("reloj_serie", {
        length: 100
    }).notNull(),
    codigoUsuario: (0, _pgcore.varchar)("codigo_usuario", {
        length: 50
    }).notNull(),
    fechaHora: (0, _pgcore.timestamp)("fecha_hora", {
        precision: 0,
        mode: "string"
    }).notNull(),
    tipoReloj: (0, _pgcore.varchar)("tipo_reloj", {
        length: 20
    }),
    estado: (0, _pgcore.varchar)({
        length: 20
    }).default("pendiente").notNull(),
    motivoRechazo: (0, _pgcore.varchar)("motivo_rechazo", {
        length: 255
    }),
    marcacionId: (0, _pgcore.uuid)("marcacion_id"),
    recibidaEn: (0, _pgcore.timestamp)("recibida_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    procesadaEn: (0, _pgcore.timestamp)("procesada_en", {
        precision: 0,
        mode: "string"
    })
}, (table)=>[
        (0, _pgcore.uniqueIndex)("ux_marcaciones_biometricas_marca").on(table.relojSerie, table.codigoUsuario, table.fechaHora),
        (0, _pgcore.index)("ix_marcaciones_biometricas_pendientes").using("btree", table.fechaHora.asc().nullsLast().op("timestamp_ops")).where((0, _drizzleorm.sql)`estado = 'pendiente'`),
        (0, _pgcore.foreignKey)({
            columns: [
                table.marcacionId
            ],
            foreignColumns: [
                marcaciones.id
            ],
            name: "fk_marcaciones_biometricas_marcacion"
        }),
        (0, _pgcore.check)("ck_marcaciones_biometricas_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['pendiente'::character varying, 'procesada'::character varying, 'rechazada'::character varying, 'descartada'::character varying])::text[])`)
    ]);
const usuariosBiometrico = (0, _pgcore.pgTable)("usuarios_biometrico", {
    relojSerie: (0, _pgcore.varchar)("reloj_serie", {
        length: 100
    }).notNull(),
    codigoUsuario: (0, _pgcore.varchar)("codigo_usuario", {
        length: 50
    }).notNull(),
    nombre: (0, _pgcore.varchar)({
        length: 100
    }).default("").notNull(),
    /** 0 usuario, 3 administrador del reloj. */ privilegio: (0, _pgcore.smallint)().default(0).notNull(),
    habilitado: (0, _pgcore.boolean)().default(true).notNull(),
    vistoEn: (0, _pgcore.timestamp)("visto_en", {
        withTimezone: true,
        precision: 6,
        mode: "string"
    }).default((0, _drizzleorm.sql)`now()`).notNull(),
    enReloj: (0, _pgcore.boolean)("en_reloj").default(true).notNull()
}, (table)=>[
        (0, _pgcore.primaryKey)({
            columns: [
                table.relojSerie,
                table.codigoUsuario
            ],
            name: "pk_usuarios_biometrico"
        })
    ]);
const sincronizacionesBiometrico = (0, _pgcore.pgTable)("sincronizaciones_biometrico", {
    relojSerie: (0, _pgcore.varchar)("reloj_serie", {
        length: 100
    }).primaryKey().notNull(),
    ultimaMarca: (0, _pgcore.timestamp)("ultima_marca", {
        precision: 0,
        mode: "string"
    }).notNull(),
    ultimaSincronizacion: (0, _pgcore.timestamp)("ultima_sincronizacion", {
        withTimezone: true,
        precision: 6,
        mode: "string"
    }).default((0, _drizzleorm.sql)`now()`).notNull(),
    equipo: (0, _pgcore.varchar)({
        length: 100
    })
});
const biometricoProgramacion = (0, _pgcore.pgTable)("biometrico_programacion", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    hora: (0, _pgcore.time)({
        precision: 0
    }).notNull(),
    dias: (0, _pgcore.varchar)({
        length: 20
    }).default("1,2,3,4,5").notNull(),
    activa: (0, _pgcore.boolean)().default(true).notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_biometrico_programacion_hora").on(table.hora),
        (0, _pgcore.check)("ck_biometrico_programacion_dias", (0, _drizzleorm.sql)`dias ~ '^[1-7](,[1-7])*$'`)
    ]);
const equiposAcceso = (0, _pgcore.pgTable)("equipos_acceso", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    usuarioId: (0, _pgcore.uuid)("usuario_id").notNull(),
    equipoHash: (0, _pgcore.varchar)("equipo_hash", {
        length: 128
    }).notNull(),
    nombre: (0, _pgcore.varchar)({
        length: 100
    }).notNull(),
    plataforma: (0, _pgcore.smallint)().notNull(),
    estado: (0, _pgcore.smallint)().default(1).notNull(),
    solicitadoEn: (0, _pgcore.timestamp)("solicitado_en", {
        withTimezone: true,
        precision: 6,
        mode: "string"
    }).default((0, _drizzleorm.sql)`now()`).notNull(),
    resueltoEn: (0, _pgcore.timestamp)("resuelto_en", {
        withTimezone: true,
        precision: 6,
        mode: "string"
    }),
    resueltoPor: (0, _pgcore.uuid)("resuelto_por"),
    motivo: (0, _pgcore.varchar)({
        length: 255
    }),
    ultimoAcceso: (0, _pgcore.timestamp)("ultimo_acceso", {
        withTimezone: true,
        precision: 6,
        mode: "string"
    }),
    vigenteHasta: (0, _pgcore.timestamp)("vigente_hasta", {
        withTimezone: true,
        precision: 6,
        mode: "string"
    }),
    ip: (0, _pgcore.varchar)({
        length: 45
    }),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        withTimezone: true,
        precision: 6,
        mode: "string"
    })
}, (table)=>[
        (0, _pgcore.uniqueIndex)("ux_equipos_acceso_usuario_hash").on(table.usuarioId, table.equipoHash),
        (0, _pgcore.index)("ix_equipos_acceso_estado").on(table.estado, table.solicitadoEn),
        (0, _pgcore.foreignKey)({
            columns: [
                table.usuarioId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_equipos_acceso_usuario"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.resueltoPor
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_equipos_acceso_resuelto"
        }),
        (0, _pgcore.check)("ck_equipos_acceso_plataforma", (0, _drizzleorm.sql)`plataforma IN (0, 1, 2, 3, 4)`),
        (0, _pgcore.check)("ck_equipos_acceso_estado", (0, _drizzleorm.sql)`estado IN (1, 2, 3, 4)`)
    ]);
const turnos = (0, _pgcore.pgTable)("turnos", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    aplicaA: (0, _pgcore.varchar)("aplica_a", {
        length: 20
    }).notNull(),
    horaEntrada: (0, _pgcore.time)("hora_entrada", {
        precision: 0
    }).notNull(),
    horaSalida: (0, _pgcore.time)("hora_salida", {
        precision: 0
    }).notNull(),
    ventanaEntradaInicio: (0, _pgcore.time)("ventana_entrada_inicio", {
        precision: 0
    }),
    ventanaEntradaFin: (0, _pgcore.time)("ventana_entrada_fin", {
        precision: 0
    }),
    ventanaSalidaInicio: (0, _pgcore.time)("ventana_salida_inicio", {
        precision: 0
    }),
    ventanaSalidaFin: (0, _pgcore.time)("ventana_salida_fin", {
        precision: 0
    }),
    toleranciaMin: (0, _pgcore.smallint)("tolerancia_min").default(10).notNull(),
    diasLaborables: (0, _pgcore.varchar)("dias_laborables", {
        length: 20
    }).default("1,2,3,4,5").notNull(),
    activo: (0, _pgcore.boolean)().default(true).notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_turnos_aplica_a").on(table.aplicaA),
        (0, _pgcore.check)("ck_turnos_aplica_a", (0, _drizzleorm.sql)`(aplica_a)::text = ANY ((ARRAY['estudiantes'::character varying, 'docentes'::character varying, 'administrativos'::character varying])::text[])`),
        (0, _pgcore.check)("ck_turnos_horas", (0, _drizzleorm.sql)`hora_salida > hora_entrada`),
        (0, _pgcore.check)("ck_turnos_tolerancia", (0, _drizzleorm.sql)`tolerancia_min >= 0`)
    ]);
const equiposAutorizados = (0, _pgcore.pgTable)("equipos_autorizados", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    nombre: (0, _pgcore.varchar)({
        length: 100
    }).notNull(),
    ubicacion: (0, _pgcore.varchar)({
        length: 150
    }).notNull(),
    tipo: (0, _pgcore.varchar)({
        length: 20
    }).notNull(),
    proposito: (0, _pgcore.varchar)({
        length: 20
    }).notNull(),
    usuariosPermitidos: (0, _pgcore.varchar)("usuarios_permitidos", {
        length: 100
    }).notNull(),
    numeroSerie: (0, _pgcore.varchar)("numero_serie", {
        length: 100
    }),
    tokenAutorizacion: (0, _pgcore.varchar)("token_autorizacion", {
        length: 255
    }),
    autorizado: (0, _pgcore.boolean)().default(false).notNull(),
    autorizadoEn: (0, _pgcore.timestamp)("autorizado_en", {
        precision: 0,
        mode: "string"
    }),
    autorizadoPorId: (0, _pgcore.uuid)("autorizado_por_id"),
    activo: (0, _pgcore.boolean)().default(true).notNull(),
    ultimoAcceso: (0, _pgcore.timestamp)("ultimo_acceso", {
        precision: 0,
        mode: "string"
    }),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    eliminadoEn: (0, _pgcore.timestamp)("eliminado_en", {
        precision: 0,
        mode: "string"
    })
}, (table)=>[
        (0, _pgcore.unique)("uq_equipos_autorizados_nombre").on(table.nombre),
        (0, _pgcore.foreignKey)({
            columns: [
                table.autorizadoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_equipos_autorizado_por"
        }),
        (0, _pgcore.check)("ck_equipos_tipo", (0, _drizzleorm.sql)`(tipo)::text = ANY ((ARRAY['kiosko'::character varying])::text[])`),
        (0, _pgcore.check)("ck_equipos_proposito", (0, _drizzleorm.sql)`(proposito)::text = ANY ((ARRAY['marcacion'::character varying, 'sesiones'::character varying])::text[])`)
    ]);
const solicitudesKiosko = (0, _pgcore.pgTable)("solicitudes_kiosko", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    codigo: (0, _pgcore.varchar)({
        length: 20
    }).notNull(),
    secretoHash: (0, _pgcore.varchar)("secreto_hash", {
        length: 64
    }).notNull(),
    // Nombre que le pone el administrador a la computadora, para reconocerla
    nombre: (0, _pgcore.varchar)({
        length: 100
    }),
    estado: (0, _pgcore.smallint)().default(1).notNull(),
    equipoId: (0, _pgcore.uuid)("equipo_id"),
    solicitadoEn: (0, _pgcore.timestamp)("solicitado_en", {
        withTimezone: true,
        mode: "string"
    }).default((0, _drizzleorm.sql)`now()`).notNull(),
    ultimaConsultaEn: (0, _pgcore.timestamp)("ultima_consulta_en", {
        withTimezone: true,
        mode: "string"
    }).default((0, _drizzleorm.sql)`now()`).notNull(),
    resueltoEn: (0, _pgcore.timestamp)("resuelto_en", {
        withTimezone: true,
        mode: "string"
    }),
    resueltoPor: (0, _pgcore.uuid)("resuelto_por")
}, (table)=>[
        (0, _pgcore.unique)("uq_solicitudes_kiosko_secreto").on(table.secretoHash),
        (0, _pgcore.unique)("uq_solicitudes_kiosko_codigo").on(table.codigo),
        (0, _pgcore.foreignKey)({
            columns: [
                table.equipoId
            ],
            foreignColumns: [
                equiposAutorizados.id
            ],
            name: "fk_solicitudes_kiosko_equipo"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.resueltoPor
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_solicitudes_kiosko_resuelto_por"
        }),
        (0, _pgcore.check)("ck_solicitudes_kiosko_estado", (0, _drizzleorm.sql)`estado IN (1, 2, 3, 4)`)
    ]);
const sesionesClase = (0, _pgcore.pgTable)("sesiones_clase", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    horarioId: (0, _pgcore.uuid)("horario_id").notNull(),
    docenteId: (0, _pgcore.uuid)("docente_id").notNull(),
    fecha: (0, _pgcore.date)().notNull(),
    horaInicioReal: (0, _pgcore.time)("hora_inicio_real", {
        precision: 0
    }),
    horaFinReal: (0, _pgcore.time)("hora_fin_real", {
        precision: 0
    }),
    estado: (0, _pgcore.varchar)({
        length: 20
    }).default("pendiente").notNull(),
    minutosPerdidos: (0, _pgcore.smallint)("minutos_perdidos").default(0).notNull(),
    tema: (0, _pgcore.varchar)({
        length: 500
    }),
    observaciones: (0, _pgcore.varchar)({
        length: 500
    }),
    justificacion: (0, _pgcore.varchar)({
        length: 500
    }),
    firmadaInicioEn: (0, _pgcore.timestamp)("firmada_inicio_en", {
        precision: 0,
        mode: "string"
    }),
    firmadaFinEn: (0, _pgcore.timestamp)("firmada_fin_en", {
        precision: 0,
        mode: "string"
    }),
    latitud: (0, _pgcore.numeric)({
        precision: 10,
        scale: 7
    }),
    longitud: (0, _pgcore.numeric)({
        precision: 10,
        scale: 7
    }),
    dentroGeocerca: (0, _pgcore.boolean)("dentro_geocerca"),
    // RF-011 V2: horas planificadas (bloque doble = una sesión) y detalle de la firma
    horaInicioPlan: (0, _pgcore.time)("hora_inicio_plan", {
        precision: 0
    }),
    horaFinPlan: (0, _pgcore.time)("hora_fin_plan", {
        precision: 0
    }),
    minutosRetraso: (0, _pgcore.smallint)("minutos_retraso").default(0).notNull(),
    salidaAutomatica: (0, _pgcore.boolean)("salida_automatica").default(false).notNull(),
    equipoIngresoId: (0, _pgcore.uuid)("equipo_ingreso_id"),
    equipoIngresoCodigo: (0, _pgcore.varchar)("equipo_ingreso_codigo", {
        length: 20
    }),
    equipoSalidaId: (0, _pgcore.uuid)("equipo_salida_id"),
    equipoSalidaCodigo: (0, _pgcore.varchar)("equipo_salida_codigo", {
        length: 20
    }),
    docenteTitularId: (0, _pgcore.uuid)("docente_titular_id"),
    justificacionEstado: (0, _pgcore.varchar)("justificacion_estado", {
        length: 15
    }),
    justificacionDocumentoUrl: (0, _pgcore.varchar)("justificacion_documento_url", {
        length: 255
    }),
    // RF-011 V7: archivo adjunto como documento (además del enlace).
    justificacionArchivoUrl: (0, _pgcore.varchar)("justificacion_archivo_url", {
        length: 255
    }),
    // RF-011 V3: motivo catalogado de la justificación (la columna `justificacion` guarda el texto).
    justificacionMotivoCodigo: (0, _pgcore.varchar)("justificacion_motivo_codigo", {
        length: 30
    }),
    justificacionSolicitadaEn: (0, _pgcore.timestamp)("justificacion_solicitada_en", {
        precision: 0,
        mode: "string"
    }),
    justificacionRevisadaPorId: (0, _pgcore.uuid)("justificacion_revisada_por_id"),
    justificacionRevisadaEn: (0, _pgcore.timestamp)("justificacion_revisada_en", {
        precision: 0,
        mode: "string"
    }),
    justificacionComentario: (0, _pgcore.varchar)("justificacion_comentario", {
        length: 500
    }),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_sesiones_clase_docente_fecha").using("btree", table.docenteId.asc().nullsLast().op("uuid_ops"), table.fecha.asc().nullsLast().op("uuid_ops")),
        (0, _pgcore.index)("ix_sesiones_clase_fecha_estado").using("btree", table.fecha.asc().nullsLast().op("text_ops"), table.estado.asc().nullsLast().op("text_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.docenteId
            ],
            foreignColumns: [
                docentes.id
            ],
            name: "fk_sesiones_clase_docente"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.horarioId
            ],
            foreignColumns: [
                horarios.id
            ],
            name: "fk_sesiones_clase_horario"
        }),
        (0, _pgcore.unique)("uq_sesiones_clase_horario_fecha").on(table.horarioId, table.fecha),
        (0, _pgcore.foreignKey)({
            columns: [
                table.equipoIngresoId
            ],
            foreignColumns: [
                equiposAutorizados.id
            ],
            name: "fk_sesiones_clase_equipo_ingreso"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.equipoSalidaId
            ],
            foreignColumns: [
                equiposAutorizados.id
            ],
            name: "fk_sesiones_clase_equipo_salida"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.docenteTitularId
            ],
            foreignColumns: [
                docentes.id
            ],
            name: "fk_sesiones_clase_docente_titular"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.justificacionRevisadaPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_sesiones_clase_justificacion_revisada_por"
        }),
        (0, _pgcore.check)("ck_sesiones_clase_justificacion_estado", (0, _drizzleorm.sql)`(justificacion_estado IS NULL) OR ((justificacion_estado)::text = ANY ((ARRAY['solicitada'::character varying, 'aprobada'::character varying, 'rechazada'::character varying])::text[]))`),
        (0, _pgcore.check)("ck_sesiones_clase_retraso", (0, _drizzleorm.sql)`minutos_retraso >= 0`),
        (0, _pgcore.check)("ck_sesiones_clase_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['pendiente'::character varying, 'en_curso'::character varying, 'cumplida'::character varying, 'parcial'::character varying, 'no_cumplida'::character varying, 'justificada'::character varying, 'reprogramada'::character varying])::text[])`),
        (0, _pgcore.check)("ck_sesiones_clase_horas", (0, _drizzleorm.sql)`(hora_fin_real IS NULL) OR (hora_inicio_real IS NULL) OR (hora_fin_real > hora_inicio_real)`),
        (0, _pgcore.check)("ck_sesiones_clase_justificada", (0, _drizzleorm.sql)`((estado)::text <> 'justificada'::text) OR (justificacion IS NOT NULL)`),
        (0, _pgcore.check)("ck_sesiones_clase_minutos", (0, _drizzleorm.sql)`minutos_perdidos >= 0`)
    ]);
const ausenciasSesion = (0, _pgcore.pgTable)("ausencias_sesion", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    sesionClaseId: (0, _pgcore.uuid)("sesion_clase_id").notNull(),
    registradoPorId: (0, _pgcore.uuid)("registrado_por_id").notNull(),
    horaDesde: (0, _pgcore.time)("hora_desde", {
        precision: 0
    }).notNull(),
    horaHasta: (0, _pgcore.time)("hora_hasta", {
        precision: 0
    }).notNull(),
    minutos: (0, _pgcore.integer)().generatedAlwaysAs((0, _drizzleorm.sql)`((EXTRACT(epoch FROM (hora_hasta - hora_desde)) / (60)::numeric))::integer`),
    motivo: (0, _pgcore.varchar)({
        length: 30
    }).notNull(),
    observacion: (0, _pgcore.varchar)({
        length: 1000
    }),
    descargo: (0, _pgcore.varchar)({
        length: 1000
    }),
    descargoEn: (0, _pgcore.timestamp)("descargo_en", {
        precision: 0,
        mode: "string"
    }),
    ausenciaRaizId: (0, _pgcore.uuid)("ausencia_raiz_id"),
    version: (0, _pgcore.smallint)().default(1).notNull(),
    vigente: (0, _pgcore.boolean)().default(true).notNull(),
    motivoCambio: (0, _pgcore.varchar)("motivo_cambio", {
        length: 500
    }),
    anulada: (0, _pgcore.boolean)().default(false).notNull(),
    anuladaPorId: (0, _pgcore.uuid)("anulada_por_id"),
    anuladaEn: (0, _pgcore.timestamp)("anulada_en", {
        precision: 0,
        mode: "string"
    }),
    motivoAnulacion: (0, _pgcore.varchar)("motivo_anulacion", {
        length: 500
    }),
    registradoEn: (0, _pgcore.timestamp)("registrado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_ausencias_sesion_sesion").using("btree", table.sesionClaseId.asc().nullsLast().op("uuid_ops")),
        (0, _pgcore.index)("ix_ausencias_sesion_raiz").using("btree", table.ausenciaRaizId.asc().nullsLast().op("uuid_ops")),
        (0, _pgcore.index)("ix_ausencias_sesion_sesion_vigente").on(table.sesionClaseId, table.vigente),
        (0, _pgcore.foreignKey)({
            columns: [
                table.registradoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_ausencias_sesion_registrado_por"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.sesionClaseId
            ],
            foreignColumns: [
                sesionesClase.id
            ],
            name: "fk_ausencias_sesion_sesion"
        }).onDelete("cascade"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.anuladaPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_ausencias_sesion_anulada_por"
        }),
        (0, _pgcore.check)("ck_ausencias_sesion_descargo", (0, _drizzleorm.sql)`(descargo IS NULL) OR (descargo_en IS NOT NULL)`),
        (0, _pgcore.check)("ck_ausencias_sesion_horas", (0, _drizzleorm.sql)`hora_hasta > hora_desde`),
        (0, _pgcore.check)("ck_ausencias_sesion_otro", (0, _drizzleorm.sql)`((motivo)::text <> 'otro'::text) OR (observacion IS NOT NULL)`),
        (0, _pgcore.check)("ck_ausencias_anulada", (0, _drizzleorm.sql)`(NOT anulada) OR (motivo_anulacion IS NOT NULL AND anulada_por_id IS NOT NULL AND anulada_en IS NOT NULL)`),
        (0, _pgcore.check)("ck_ausencias_version", (0, _drizzleorm.sql)`version >= 1`),
        (0, _pgcore.check)("ck_ausencias_cambio", (0, _drizzleorm.sql)`version = 1 OR motivo_cambio IS NOT NULL`)
    ]);
const evidenciasAusencia = (0, _pgcore.pgTable)("evidencias_ausencia", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    ausenciaId: (0, _pgcore.uuid)("ausencia_id").notNull(),
    archivoUrl: (0, _pgcore.varchar)("archivo_url", {
        length: 500
    }).notNull(),
    tomadaEn: (0, _pgcore.timestamp)("tomada_en", {
        precision: 0,
        mode: "string"
    }),
    orden: (0, _pgcore.smallint)().default(1).notNull(),
    vigente: (0, _pgcore.boolean)().default(true).notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.foreignKey)({
            columns: [
                table.ausenciaId
            ],
            foreignColumns: [
                ausenciasSesion.id
            ],
            name: "fk_evidencias_ausencia_ausencia"
        }).onDelete("cascade"),
        (0, _pgcore.uniqueIndex)("uq_evidencias_ausencia_orden").on(table.ausenciaId, table.orden).where((0, _drizzleorm.sql)`vigente = true`)
    ]);
const consolidadosDocente = (0, _pgcore.pgTable)("consolidados_docente", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    docenteId: (0, _pgcore.uuid)("docente_id").notNull(),
    periodoId: (0, _pgcore.uuid)("periodo_id").notNull(),
    estado: (0, _pgcore.varchar)({
        length: 20
    }).default("cerrado").notNull(),
    version: (0, _pgcore.integer)().default(1).notNull(),
    vigente: (0, _pgcore.boolean)().default(true).notNull(),
    motivoCambio: (0, _pgcore.varchar)("motivo_cambio", {
        length: 1000
    }),
    sesionesProgramadas: (0, _pgcore.smallint)("sesiones_programadas").notNull(),
    sesionesCumplidas: (0, _pgcore.smallint)("sesiones_cumplidas").notNull(),
    sesionesParciales: (0, _pgcore.smallint)("sesiones_parciales").default(0).notNull(),
    sesionesNoCumplidas: (0, _pgcore.smallint)("sesiones_no_cumplidas").default(0).notNull(),
    sesionesJustificadas: (0, _pgcore.smallint)("sesiones_justificadas").default(0).notNull(),
    minutosPerdidosFirma: (0, _pgcore.integer)("minutos_perdidos_firma").default(0).notNull(),
    totalAusencias: (0, _pgcore.smallint)("total_ausencias").default(0).notNull(),
    minutosFueraAula: (0, _pgcore.integer)("minutos_fuera_aula").default(0).notNull(),
    minutosTotalFuera: (0, _pgcore.integer)("minutos_total_fuera").default(0).notNull(),
    // RF-013 V2: horas pedagógicas (nulos en los consolidados anteriores) y decisión registrada.
    minutosProgramados: (0, _pgcore.integer)("minutos_programados"),
    minutosDictados: (0, _pgcore.integer)("minutos_dictados"),
    minutosHoraPedagogica: (0, _pgcore.smallint)("minutos_hora_pedagogica"),
    decisionRegistradaEn: (0, _pgcore.timestamp)("decision_registrada_en", {
        precision: 0,
        mode: "string"
    }),
    decision: (0, _pgcore.varchar)({
        length: 20
    }).default("ninguna").notNull(),
    observacion: (0, _pgcore.varchar)({
        length: 1000
    }),
    generadoPorId: (0, _pgcore.uuid)("generado_por_id").notNull(),
    generadoEn: (0, _pgcore.timestamp)("generado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    enviadoEn: (0, _pgcore.timestamp)("enviado_en", {
        precision: 0,
        mode: "string"
    })
}, (table)=>[
        (0, _pgcore.foreignKey)({
            columns: [
                table.docenteId
            ],
            foreignColumns: [
                docentes.id
            ],
            name: "fk_consolidados_docente_docente"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.generadoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_consolidados_docente_generado_por"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.periodoId
            ],
            foreignColumns: [
                periodosAcademicos.id
            ],
            name: "fk_consolidados_docente_periodo"
        }),
        (0, _pgcore.uniqueIndex)("uq_consolidados_docente_vigente").on(table.docenteId, table.periodoId).where((0, _drizzleorm.sql)`vigente = true`),
        (0, _pgcore.check)("ck_consolidados_docente_ausencias", (0, _drizzleorm.sql)`(total_ausencias >= 0) AND (minutos_fuera_aula >= 0)`),
        (0, _pgcore.check)("ck_consolidados_docente_decision", (0, _drizzleorm.sql)`(decision)::text = ANY ((ARRAY['ninguna'::character varying, 'llamada_atencion'::character varying, 'compromiso_mejora'::character varying, 'descuento'::character varying, 'derivado'::character varying])::text[])`),
        (0, _pgcore.check)("ck_consolidados_docente_sesiones", (0, _drizzleorm.sql)`(sesiones_programadas >= 0) AND (sesiones_cumplidas >= 0)`),
        (0, _pgcore.check)("ck_consolidados_docente_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['cerrado'::character varying, 'reabierto'::character varying])::text[])`)
    ]);
const solicitudesRevisionConsolidado = (0, _pgcore.pgTable)("solicitudes_revision_consolidado", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    consolidadoId: (0, _pgcore.uuid)("consolidado_id").notNull(),
    docenteId: (0, _pgcore.uuid)("docente_id").notNull(),
    estado: (0, _pgcore.varchar)({
        length: 20
    }).default("solicitada").notNull(),
    motivo: (0, _pgcore.varchar)({
        length: 1000
    }).notNull(),
    adjuntoUrl: (0, _pgcore.varchar)("adjunto_url", {
        length: 500
    }),
    solicitadoEn: (0, _pgcore.timestamp)("solicitado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    resueltoPorId: (0, _pgcore.uuid)("resuelto_por_id"),
    resueltoEn: (0, _pgcore.timestamp)("resuelto_en", {
        precision: 0,
        mode: "string"
    }),
    respuesta: (0, _pgcore.varchar)({
        length: 1000
    })
}, (table)=>[
        (0, _pgcore.foreignKey)({
            columns: [
                table.consolidadoId
            ],
            foreignColumns: [
                consolidadosDocente.id
            ],
            name: "fk_solicitudes_revision_consolidado"
        }).onDelete("cascade"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.docenteId
            ],
            foreignColumns: [
                docentes.id
            ],
            name: "fk_solicitudes_revision_docente"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.resueltoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_solicitudes_revision_resuelto_por"
        }),
        (0, _pgcore.uniqueIndex)("uq_solicitud_revision_pendiente").on(table.consolidadoId).where((0, _drizzleorm.sql)`estado = 'solicitada'`),
        (0, _pgcore.check)("ck_solicitudes_revision_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['solicitada'::character varying, 'aceptada'::character varying, 'rechazada'::character varying])::text[])`)
    ]);
const incidenciasConducta = (0, _pgcore.pgTable)("incidencias_conducta", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    matriculaId: (0, _pgcore.uuid)("matricula_id").notNull(),
    periodoId: (0, _pgcore.uuid)("periodo_id").notNull(),
    registradoPorId: (0, _pgcore.uuid)("registrado_por_id").notNull(),
    fecha: (0, _pgcore.date)().notNull(),
    tipo: (0, _pgcore.varchar)({
        length: 10
    }).notNull(),
    categoria: (0, _pgcore.varchar)({
        length: 100
    }).notNull(),
    gravedad: (0, _pgcore.varchar)({
        length: 10
    }),
    descripcion: (0, _pgcore.varchar)({
        length: 1000
    }).notNull(),
    lugar: (0, _pgcore.varchar)({
        length: 100
    }),
    medidasTomadas: (0, _pgcore.varchar)("medidas_tomadas", {
        length: 1000
    }),
    apoderadoNotificado: (0, _pgcore.boolean)("apoderado_notificado").default(false).notNull(),
    fechaNotificacion: (0, _pgcore.date)("fecha_notificacion"),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_incidencias_matricula_fecha").using("btree", table.matriculaId.asc().nullsLast().op("date_ops"), table.fecha.asc().nullsLast().op("date_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.matriculaId
            ],
            foreignColumns: [
                matriculas.id
            ],
            name: "fk_incidencias_matricula"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.periodoId
            ],
            foreignColumns: [
                periodosAcademicos.id
            ],
            name: "fk_incidencias_periodo"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.registradoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_incidencias_registrado_por"
        }),
        (0, _pgcore.check)("ck_incidencias_gravedad", (0, _drizzleorm.sql)`(((tipo)::text = 'merito'::text) AND (gravedad IS NULL)) OR (((tipo)::text = 'falta'::text) AND ((gravedad)::text = ANY ((ARRAY['leve'::character varying, 'grave'::character varying, 'muy_grave'::character varying])::text[])))`),
        (0, _pgcore.check)("ck_incidencias_notificacion", (0, _drizzleorm.sql)`(NOT apoderado_notificado) OR (fecha_notificacion IS NOT NULL)`),
        (0, _pgcore.check)("ck_incidencias_tipo", (0, _drizzleorm.sql)`(tipo)::text = ANY ((ARRAY['merito'::character varying, 'falta'::character varying])::text[])`)
    ]);
const observacionesEstudiante = (0, _pgcore.pgTable)("observaciones_estudiante", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    matriculaId: (0, _pgcore.uuid)("matricula_id").notNull(),
    registradoPorId: (0, _pgcore.uuid)("registrado_por_id").notNull(),
    fecha: (0, _pgcore.date)().notNull(),
    tipo: (0, _pgcore.varchar)({
        length: 20
    }).notNull(),
    observacion: (0, _pgcore.varchar)({
        length: 2000
    }).notNull(),
    seguimiento: (0, _pgcore.varchar)({
        length: 2000
    }),
    derivadoA: (0, _pgcore.varchar)("derivado_a", {
        length: 100
    }),
    esConfidencial: (0, _pgcore.boolean)("es_confidencial").default(false).notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_observaciones_matricula_fecha").using("btree", table.matriculaId.asc().nullsLast().op("date_ops"), table.fecha.asc().nullsLast().op("date_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.matriculaId
            ],
            foreignColumns: [
                matriculas.id
            ],
            name: "fk_observaciones_matricula"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.registradoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_observaciones_registrado_por"
        })
    ]);
const comunicados = (0, _pgcore.pgTable)("comunicados", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    autorId: (0, _pgcore.uuid)("autor_id").notNull(),
    titulo: (0, _pgcore.varchar)({
        length: 150
    }).notNull(),
    contenido: (0, _pgcore.text)().notNull(),
    dirigidoA: (0, _pgcore.varchar)("dirigido_a", {
        length: 20
    }).notNull(),
    gradoId: (0, _pgcore.uuid)("grado_id"),
    seccionId: (0, _pgcore.uuid)("seccion_id"),
    prioridad: (0, _pgcore.varchar)({
        length: 10
    }).default("normal").notNull(),
    estado: (0, _pgcore.varchar)({
        length: 20
    }).default("borrador").notNull(),
    adjuntoUrl: (0, _pgcore.varchar)("adjunto_url", {
        length: 255
    }),
    publicadoEn: (0, _pgcore.timestamp)("publicado_en", {
        precision: 0,
        mode: "string"
    }),
    venceEn: (0, _pgcore.timestamp)("vence_en", {
        precision: 0,
        mode: "string"
    }),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_comunicados_estado_fecha").using("btree", table.estado.asc().nullsLast().op("text_ops"), table.publicadoEn.asc().nullsLast().op("text_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.autorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_comunicados_autor"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.gradoId
            ],
            foreignColumns: [
                grados.id
            ],
            name: "fk_comunicados_grado"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.seccionId
            ],
            foreignColumns: [
                secciones.id
            ],
            name: "fk_comunicados_seccion"
        }),
        (0, _pgcore.check)("ck_comunicados_dirigido", (0, _drizzleorm.sql)`(dirigido_a)::text = ANY ((ARRAY['todos'::character varying, 'docentes'::character varying, 'estudiantes'::character varying, 'apoderados'::character varying])::text[])`),
        (0, _pgcore.check)("ck_comunicados_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['borrador'::character varying, 'publicado'::character varying, 'archivado'::character varying])::text[])`),
        (0, _pgcore.check)("ck_comunicados_prioridad", (0, _drizzleorm.sql)`(prioridad)::text = ANY ((ARRAY['normal'::character varying, 'importante'::character varying, 'urgente'::character varying])::text[])`),
        (0, _pgcore.check)("ck_comunicados_publicado", (0, _drizzleorm.sql)`((estado)::text = 'borrador'::text) OR (publicado_en IS NOT NULL)`),
        (0, _pgcore.check)("ck_comunicados_vence", (0, _drizzleorm.sql)`(vence_en IS NULL) OR (publicado_en IS NULL) OR (vence_en > publicado_en)`)
    ]);
const notificaciones = (0, _pgcore.pgTable)("notificaciones", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    usuarioId: (0, _pgcore.uuid)("usuario_id").notNull(),
    titulo: (0, _pgcore.varchar)({
        length: 150
    }).notNull(),
    mensaje: (0, _pgcore.varchar)({
        length: 500
    }).notNull(),
    tipo: (0, _pgcore.varchar)({
        length: 20
    }).default("informacion").notNull(),
    enlaceUrl: (0, _pgcore.varchar)("enlace_url", {
        length: 255
    }),
    comunicadoId: (0, _pgcore.uuid)("comunicado_id"),
    sesionClaseId: (0, _pgcore.uuid)("sesion_clase_id"),
    leida: (0, _pgcore.boolean)().default(false).notNull(),
    leidaEn: (0, _pgcore.timestamp)("leida_en", {
        precision: 0,
        mode: "string"
    }),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_notificaciones_comunicado").using("btree", table.comunicadoId.asc().nullsLast().op("uuid_ops")).where((0, _drizzleorm.sql)`(comunicado_id IS NOT NULL)`),
        (0, _pgcore.index)("ix_notificaciones_usuario_no_leidas").using("btree", table.usuarioId.asc().nullsLast().op("timestamp_ops"), table.creadoEn.asc().nullsLast().op("timestamp_ops")).where((0, _drizzleorm.sql)`(NOT leida)`),
        (0, _pgcore.foreignKey)({
            columns: [
                table.comunicadoId
            ],
            foreignColumns: [
                comunicados.id
            ],
            name: "fk_notificaciones_comunicado"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.sesionClaseId
            ],
            foreignColumns: [
                sesionesClase.id
            ],
            name: "fk_notificaciones_sesion"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.usuarioId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_notificaciones_usuario"
        }).onDelete("cascade"),
        (0, _pgcore.check)("ck_notificaciones_leida", (0, _drizzleorm.sql)`(NOT leida) OR (leida_en IS NOT NULL)`),
        (0, _pgcore.check)("ck_notificaciones_tipo", (0, _drizzleorm.sql)`(tipo)::text = ANY ((ARRAY['informacion'::character varying, 'alerta'::character varying, 'recordatorio'::character varying])::text[])`)
    ]);
const unidadesAprendizaje = (0, _pgcore.pgTable)("unidades_aprendizaje", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    cursoSeccionId: (0, _pgcore.uuid)("curso_seccion_id").notNull(),
    periodoId: (0, _pgcore.uuid)("periodo_id"),
    titulo: (0, _pgcore.varchar)({
        length: 150
    }).notNull(),
    descripcion: (0, _pgcore.varchar)({
        length: 1000
    }),
    orden: (0, _pgcore.smallint)().default(1).notNull(),
    fechaInicio: (0, _pgcore.date)("fecha_inicio"),
    fechaFin: (0, _pgcore.date)("fecha_fin"),
    publicada: (0, _pgcore.boolean)().default(false).notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_unidades_curso_seccion").using("btree", table.cursoSeccionId.asc().nullsLast().op("int2_ops"), table.orden.asc().nullsLast().op("int2_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.cursoSeccionId
            ],
            foreignColumns: [
                cursosSeccion.id
            ],
            name: "fk_unidades_curso_seccion"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.periodoId
            ],
            foreignColumns: [
                periodosAcademicos.id
            ],
            name: "fk_unidades_periodo"
        }),
        (0, _pgcore.check)("ck_unidades_fechas", (0, _drizzleorm.sql)`(fecha_fin IS NULL) OR (fecha_inicio IS NULL) OR (fecha_fin >= fecha_inicio)`)
    ]);
const materiales = (0, _pgcore.pgTable)("materiales", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    unidadId: (0, _pgcore.uuid)("unidad_id").notNull(),
    sesionClaseId: (0, _pgcore.uuid)("sesion_clase_id"),
    publicadoPorId: (0, _pgcore.uuid)("publicado_por_id").notNull(),
    titulo: (0, _pgcore.varchar)({
        length: 150
    }).notNull(),
    descripcion: (0, _pgcore.varchar)({
        length: 1000
    }),
    tipo: (0, _pgcore.varchar)({
        length: 20
    }).notNull(),
    url: (0, _pgcore.varchar)({
        length: 500
    }),
    archivoNombre: (0, _pgcore.varchar)("archivo_nombre", {
        length: 255
    }),
    archivoTamanoBytes: (0, _pgcore.integer)("archivo_tamano_bytes"),
    adjuntos: (0, _pgcore.jsonb)("adjuntos").$type().default((0, _drizzleorm.sql)`'[]'::jsonb`).notNull(),
    horarioId: (0, _pgcore.uuid)("horario_id"),
    esPlanificado: (0, _pgcore.boolean)("es_planificado").default(false).notNull(),
    fechaCongelada: (0, _pgcore.boolean)("fecha_congelada").default(false).notNull(),
    vigente: (0, _pgcore.boolean)().default(true).notNull(),
    permiteDescarga: (0, _pgcore.boolean)("permite_descarga").default(true).notNull(),
    visible: (0, _pgcore.boolean)().default(true).notNull(),
    orden: (0, _pgcore.smallint)().default(1).notNull(),
    fechaProgramada: (0, _pgcore.date)("fecha_programada"),
    publicadoEn: (0, _pgcore.timestamp)("publicado_en", {
        precision: 0,
        mode: "string"
    }),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_materiales_unidad").using("btree", table.unidadId.asc().nullsLast().op("int2_ops"), table.orden.asc().nullsLast().op("int2_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.publicadoPorId
            ],
            foreignColumns: [
                docentes.id
            ],
            name: "fk_materiales_publicado_por"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.sesionClaseId
            ],
            foreignColumns: [
                sesionesClase.id
            ],
            name: "fk_materiales_sesion_clase"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.horarioId
            ],
            foreignColumns: [
                horarios.id
            ],
            name: "fk_materiales_horario"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.unidadId
            ],
            foreignColumns: [
                unidadesAprendizaje.id
            ],
            name: "fk_materiales_unidad"
        }),
        (0, _pgcore.check)("ck_materiales_tipo", (0, _drizzleorm.sql)`(tipo)::text = ANY ((ARRAY['documento'::character varying, 'presentacion'::character varying, 'hoja_calculo'::character varying, 'imagen'::character varying, 'audio'::character varying, 'video'::character varying, 'enlace'::character varying])::text[])`),
        (0, _pgcore.check)("ck_materiales_planificado", (0, _drizzleorm.sql)`(NOT es_planificado) OR (fecha_programada IS NOT NULL)`),
        (0, _pgcore.check)("ck_materiales_publicado", (0, _drizzleorm.sql)`(publicado_en IS NULL) OR (url IS NOT NULL)`)
    ]);
const materialVersiones = (0, _pgcore.pgTable)("material_versiones", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    materialId: (0, _pgcore.uuid)("material_id").notNull(),
    url: (0, _pgcore.varchar)({
        length: 500
    }).notNull(),
    archivoNombre: (0, _pgcore.varchar)("archivo_nombre", {
        length: 255
    }),
    archivoTamanoBytes: (0, _pgcore.integer)("archivo_tamano_bytes"),
    vigente: (0, _pgcore.boolean)().default(true).notNull(),
    creadoPorId: (0, _pgcore.uuid)("creado_por_id").notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_material_versiones_material").using("btree", table.materialId.asc().nullsLast().op("uuid_ops")),
        (0, _pgcore.uniqueIndex)("ux_material_versiones_vigente").on(table.materialId).where((0, _drizzleorm.sql)`vigente = true`),
        (0, _pgcore.foreignKey)({
            columns: [
                table.materialId
            ],
            foreignColumns: [
                materiales.id
            ],
            name: "fk_material_versiones_material"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.creadoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_material_versiones_creado_por"
        })
    ]);
const materialCambiosFecha = (0, _pgcore.pgTable)("material_cambios_fecha", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    materialId: (0, _pgcore.uuid)("material_id").notNull(),
    fechaAnterior: (0, _pgcore.date)("fecha_anterior").notNull(),
    fechaSolicitada: (0, _pgcore.date)("fecha_solicitada").notNull(),
    motivo: (0, _pgcore.varchar)({
        length: 500
    }).notNull(),
    estado: (0, _pgcore.varchar)({
        length: 20
    }).default("solicitada").notNull(),
    solicitadoPorId: (0, _pgcore.uuid)("solicitado_por_id").notNull(),
    solicitadoEn: (0, _pgcore.timestamp)("solicitado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    resueltoPorId: (0, _pgcore.uuid)("resuelto_por_id"),
    resueltoEn: (0, _pgcore.timestamp)("resuelto_en", {
        precision: 0,
        mode: "string"
    }),
    respuesta: (0, _pgcore.varchar)({
        length: 500
    })
}, (table)=>[
        (0, _pgcore.index)("ix_material_cambios_fecha_material").using("btree", table.materialId.asc().nullsLast().op("uuid_ops")),
        (0, _pgcore.uniqueIndex)("ux_material_cambios_fecha_abierta").on(table.materialId).where((0, _drizzleorm.sql)`((estado)::text = 'solicitada'::text)`),
        (0, _pgcore.foreignKey)({
            columns: [
                table.materialId
            ],
            foreignColumns: [
                materiales.id
            ],
            name: "fk_material_cambios_fecha_material"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.solicitadoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_material_cambios_fecha_solicitado_por"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.resueltoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_material_cambios_fecha_resuelto_por"
        }),
        (0, _pgcore.check)("ck_material_cambios_fecha_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['solicitada'::character varying, 'aprobada'::character varying, 'rechazada'::character varying])::text[])`),
        (0, _pgcore.check)("ck_material_cambios_fecha_resuelto", (0, _drizzleorm.sql)`((estado)::text = 'solicitada'::text) OR ((resuelto_por_id IS NOT NULL) AND (resuelto_en IS NOT NULL))`)
    ]);
const tareas = (0, _pgcore.pgTable)("tareas", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    cursoSeccionId: (0, _pgcore.uuid)("curso_seccion_id").notNull(),
    periodoId: (0, _pgcore.uuid)("periodo_id"),
    unidadId: (0, _pgcore.uuid)("unidad_id"),
    sesionClaseId: (0, _pgcore.uuid)("sesion_clase_id"),
    titulo: (0, _pgcore.varchar)({
        length: 150
    }).notNull(),
    instrucciones: (0, _pgcore.text)(),
    adjuntos: (0, _pgcore.jsonb)("adjuntos").$type().default((0, _drizzleorm.sql)`'[]'::jsonb`).notNull(),
    tipo: (0, _pgcore.varchar)({
        length: 20
    }).notNull(),
    puntajeMaximo: (0, _pgcore.numeric)("puntaje_maximo", {
        precision: 4,
        scale: 2
    }).default("20").notNull(),
    publicadaEn: (0, _pgcore.timestamp)("publicada_en", {
        precision: 0,
        mode: "string"
    }),
    fechaLimite: (0, _pgcore.timestamp)("fecha_limite", {
        precision: 0,
        mode: "string"
    }).notNull(),
    permiteEntregaTardia: (0, _pgcore.boolean)("permite_entrega_tardia").default(false).notNull(),
    intentosMaximos: (0, _pgcore.smallint)("intentos_maximos").default(1).notNull(),
    limiteTiempoMinutos: (0, _pgcore.integer)("limite_tiempo_minutos"),
    calculoNotaIntentos: (0, _pgcore.varchar)("calculo_nota_intentos", {
        length: 20
    }).default("mas_alta").notNull(),
    revelarRespuestas: (0, _pgcore.varchar)("revelar_respuestas", {
        length: 30
    }).default("al_terminar_intentos").notNull(),
    tiposArchivo: (0, _pgcore.varchar)("tipos_archivo", {
        length: 100
    }),
    estado: (0, _pgcore.varchar)({
        length: 20
    }).default("borrador").notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_tareas_curso_seccion_limite").using("btree", table.cursoSeccionId.asc().nullsLast().op("timestamp_ops"), table.fechaLimite.asc().nullsLast().op("timestamp_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.cursoSeccionId
            ],
            foreignColumns: [
                cursosSeccion.id
            ],
            name: "fk_tareas_curso_seccion"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.periodoId
            ],
            foreignColumns: [
                periodosAcademicos.id
            ],
            name: "fk_tareas_periodo"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.sesionClaseId
            ],
            foreignColumns: [
                sesionesClase.id
            ],
            name: "fk_tareas_sesion_clase"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.unidadId
            ],
            foreignColumns: [
                unidadesAprendizaje.id
            ],
            name: "fk_tareas_unidad"
        }),
        (0, _pgcore.check)("ck_tareas_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['borrador'::character varying, 'publicada'::character varying, 'cerrada'::character varying])::text[])`),
        (0, _pgcore.check)("ck_tareas_fechas", (0, _drizzleorm.sql)`(publicada_en IS NULL) OR (fecha_limite > publicada_en)`),
        (0, _pgcore.check)("ck_tareas_intentos", (0, _drizzleorm.sql)`intentos_maximos > 0`),
        (0, _pgcore.check)("ck_tareas_publicada", (0, _drizzleorm.sql)`((estado)::text = 'borrador'::text) OR (publicada_en IS NOT NULL)`),
        (0, _pgcore.check)("ck_tareas_puntaje", (0, _drizzleorm.sql)`(puntaje_maximo > (0)::numeric) AND (puntaje_maximo <= (20)::numeric)`),
        (0, _pgcore.check)("ck_tareas_tipo", (0, _drizzleorm.sql)`(tipo)::text = ANY ((ARRAY['trabajo'::character varying, 'entregable'::character varying, 'cuestionario'::character varying, 'proyecto'::character varying, 'examen'::character varying])::text[])`),
        (0, _pgcore.check)("ck_tareas_calculo_intentos", (0, _drizzleorm.sql)`(calculo_nota_intentos)::text = ANY ((ARRAY['mas_alta'::character varying, 'ultima'::character varying, 'promedio'::character varying])::text[])`),
        (0, _pgcore.check)("ck_tareas_revelar_respuestas", (0, _drizzleorm.sql)`(revelar_respuestas)::text = ANY ((ARRAY['al_terminar_intentos'::character varying, 'despues_fecha_limite'::character varying, 'inmediato'::character varying, 'nunca'::character varying])::text[])`)
    ]);
const preguntasTarea = (0, _pgcore.pgTable)("preguntas_tarea", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    tareaId: (0, _pgcore.uuid)("tarea_id").notNull(),
    enunciado: (0, _pgcore.varchar)({
        length: 1000
    }).notNull(),
    tipo: (0, _pgcore.varchar)({
        length: 20
    }).notNull(),
    puntaje: (0, _pgcore.numeric)({
        precision: 4,
        scale: 2
    }).default("1").notNull(),
    orden: (0, _pgcore.smallint)().notNull()
}, (table)=>[
        (0, _pgcore.foreignKey)({
            columns: [
                table.tareaId
            ],
            foreignColumns: [
                tareas.id
            ],
            name: "fk_preguntas_tarea_tarea"
        }).onDelete("cascade"),
        (0, _pgcore.unique)("uq_preguntas_tarea_orden").on(table.tareaId, table.orden),
        (0, _pgcore.check)("ck_preguntas_tarea_puntaje", (0, _drizzleorm.sql)`puntaje > (0)::numeric`),
        (0, _pgcore.check)("ck_preguntas_tarea_tipo", (0, _drizzleorm.sql)`(tipo)::text = ANY ((ARRAY['opcion_unica'::character varying, 'opcion_multiple'::character varying, 'respuesta_corta'::character varying])::text[])`)
    ]);
const opcionesPregunta = (0, _pgcore.pgTable)("opciones_pregunta", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    preguntaId: (0, _pgcore.uuid)("pregunta_id").notNull(),
    texto: (0, _pgcore.varchar)({
        length: 255
    }).notNull(),
    esCorrecta: (0, _pgcore.boolean)("es_correcta").default(false).notNull(),
    orden: (0, _pgcore.smallint)().notNull()
}, (table)=>[
        (0, _pgcore.foreignKey)({
            columns: [
                table.preguntaId
            ],
            foreignColumns: [
                preguntasTarea.id
            ],
            name: "fk_opciones_pregunta_pregunta"
        }).onDelete("cascade"),
        (0, _pgcore.unique)("uq_opciones_pregunta_orden").on(table.preguntaId, table.orden)
    ]);
const entregasTarea = (0, _pgcore.pgTable)("entregas_tarea", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    tareaId: (0, _pgcore.uuid)("tarea_id").notNull(),
    matriculaId: (0, _pgcore.uuid)("matricula_id").notNull(),
    intento: (0, _pgcore.smallint)().default(1).notNull(),
    iniciadoEn: (0, _pgcore.timestamp)("iniciado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    entregadaEn: (0, _pgcore.timestamp)("entregada_en", {
        precision: 0,
        mode: "string"
    }),
    texto: (0, _pgcore.text)(),
    archivoUrl: (0, _pgcore.varchar)("archivo_url", {
        length: 500
    }),
    archivoNombre: (0, _pgcore.varchar)("archivo_nombre", {
        length: 255
    }),
    archivoTamanoBytes: (0, _pgcore.integer)("archivo_tamano_bytes"),
    enlaceUrl: (0, _pgcore.varchar)("enlace_url", {
        length: 500
    }),
    respuestas: (0, _pgcore.jsonb)(),
    esTardia: (0, _pgcore.boolean)("es_tardia").default(false).notNull(),
    estado: (0, _pgcore.varchar)({
        length: 20
    }).default("entregada").notNull(),
    nota: (0, _pgcore.numeric)({
        precision: 4,
        scale: 2
    }),
    retroalimentacion: (0, _pgcore.varchar)({
        length: 2000
    }),
    calificadaPorId: (0, _pgcore.uuid)("calificada_por_id"),
    calificadaEn: (0, _pgcore.timestamp)("calificada_en", {
        precision: 0,
        mode: "string"
    })
}, (table)=>[
        (0, _pgcore.index)("ix_entregas_tarea_matricula").using("btree", table.matriculaId.asc().nullsLast().op("uuid_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.calificadaPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_entregas_tarea_calificada_por"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.matriculaId
            ],
            foreignColumns: [
                matriculas.id
            ],
            name: "fk_entregas_tarea_matricula"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.tareaId
            ],
            foreignColumns: [
                tareas.id
            ],
            name: "fk_entregas_tarea_tarea"
        }),
        (0, _pgcore.unique)("uq_entregas_tarea_intento").on(table.tareaId, table.matriculaId, table.intento),
        (0, _pgcore.check)("ck_entregas_tarea_calificada", (0, _drizzleorm.sql)`((estado)::text <> 'calificada'::text) OR ((nota IS NOT NULL) AND (calificada_en IS NOT NULL))`),
        (0, _pgcore.check)("ck_entregas_tarea_contenido", (0, _drizzleorm.sql)`((estado)::text = 'en_progreso'::text) OR ((estado)::text = 'borrador'::text) OR (texto IS NOT NULL) OR (archivo_url IS NOT NULL) OR (enlace_url IS NOT NULL) OR (respuestas IS NOT NULL)`),
        (0, _pgcore.check)("ck_entregas_tarea_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['en_progreso'::character varying, 'borrador'::character varying, 'entregada'::character varying, 'calificada'::character varying, 'devuelta'::character varying])::text[])`),
        (0, _pgcore.check)("ck_entregas_tarea_nota", (0, _drizzleorm.sql)`(nota IS NULL) OR ((nota >= (0)::numeric) AND (nota <= (20)::numeric))`)
    ]);
const publicacionesAula = (0, _pgcore.pgTable)("publicaciones_aula", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    cursoSeccionId: (0, _pgcore.uuid)("curso_seccion_id").notNull(),
    autorId: (0, _pgcore.uuid)("autor_id").notNull(),
    contenido: (0, _pgcore.text)().notNull(),
    adjuntoUrl: (0, _pgcore.varchar)("adjunto_url", {
        length: 500
    }),
    adjuntos: (0, _pgcore.jsonb)("adjuntos").$type().default((0, _drizzleorm.sql)`'[]'::jsonb`).notNull(),
    encuesta: (0, _pgcore.jsonb)("encuesta").$type(),
    fijada: (0, _pgcore.boolean)().default(false).notNull(),
    vigente: (0, _pgcore.boolean)().default(true).notNull(),
    ocultadoPorId: (0, _pgcore.uuid)("ocultado_por_id"),
    ocultadoEn: (0, _pgcore.timestamp)("ocultado_en", {
        precision: 0,
        mode: "string"
    }),
    motivoOcultamiento: (0, _pgcore.varchar)("motivo_ocultamiento", {
        length: 255
    }),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    eliminadoEn: (0, _pgcore.timestamp)("eliminado_en", {
        precision: 0,
        mode: "string"
    })
}, (table)=>[
        (0, _pgcore.index)("ix_publicaciones_aula_curso_fecha").using("btree", table.cursoSeccionId.asc().nullsLast().op("timestamp_ops"), table.creadoEn.asc().nullsLast().op("timestamp_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.autorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_publicaciones_aula_autor"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.cursoSeccionId
            ],
            foreignColumns: [
                cursosSeccion.id
            ],
            name: "fk_publicaciones_aula_curso_seccion"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.ocultadoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_publicaciones_aula_ocultado_por"
        })
    ]);
const votosEncuestaMuro = (0, _pgcore.pgTable)("votos_encuesta_muro", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    publicacionId: (0, _pgcore.uuid)("publicacion_id").notNull(),
    usuarioId: (0, _pgcore.uuid)("usuario_id").notNull(),
    opcionId: (0, _pgcore.varchar)("opcion_id", {
        length: 64
    }).notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_votos_encuesta_muro_usuario").on(table.publicacionId, table.usuarioId),
        (0, _pgcore.index)("ix_votos_encuesta_muro_pub").using("btree", table.publicacionId.asc().nullsLast()),
        (0, _pgcore.foreignKey)({
            columns: [
                table.publicacionId
            ],
            foreignColumns: [
                publicacionesAula.id
            ],
            name: "fk_votos_encuesta_muro_publicacion"
        }).onDelete("cascade"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.usuarioId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_votos_encuesta_muro_usuario"
        }).onDelete("cascade")
    ]);
const solicitudesAcceso = (0, _pgcore.pgTable)("solicitudes_acceso", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    tipo: (0, _pgcore.varchar)({
        length: 40
    }).notNull(),
    personaId: (0, _pgcore.uuid)("persona_id").notNull(),
    usuarioId: (0, _pgcore.uuid)("usuario_id"),
    estado: (0, _pgcore.varchar)({
        length: 20
    }).default("pendiente").notNull(),
    detalle: (0, _pgcore.jsonb)().$type(),
    observacion: (0, _pgcore.varchar)({
        length: 300
    }),
    atendidoPorId: (0, _pgcore.uuid)("atendido_por_id"),
    atendidoEn: (0, _pgcore.timestamp)("atendido_en", {
        precision: 0,
        mode: "string"
    }),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_solicitudes_acceso_estado_fecha").using("btree", table.estado.asc().nullsLast(), table.creadoEn.desc().nullsLast()),
        (0, _pgcore.index)("ix_solicitudes_acceso_persona").using("btree", table.personaId.asc().nullsLast()),
        (0, _pgcore.foreignKey)({
            columns: [
                table.personaId
            ],
            foreignColumns: [
                personas.id
            ],
            name: "fk_solicitudes_acceso_persona"
        }).onDelete("cascade"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.usuarioId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_solicitudes_acceso_usuario"
        }).onDelete("set null"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.atendidoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_solicitudes_acceso_atendido_por"
        }).onDelete("set null")
    ]);
const comentariosPublicacion = (0, _pgcore.pgTable)("comentarios_publicacion", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    publicacionId: (0, _pgcore.uuid)("publicacion_id").notNull(),
    autorId: (0, _pgcore.uuid)("autor_id").notNull(),
    contenido: (0, _pgcore.varchar)({
        length: 1000
    }).notNull(),
    vigente: (0, _pgcore.boolean)().default(true).notNull(),
    ocultadoPorId: (0, _pgcore.uuid)("ocultado_por_id"),
    ocultadoEn: (0, _pgcore.timestamp)("ocultado_en", {
        precision: 0,
        mode: "string"
    }),
    motivoOcultamiento: (0, _pgcore.varchar)("motivo_ocultamiento", {
        length: 255
    }),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    eliminadoEn: (0, _pgcore.timestamp)("eliminado_en", {
        precision: 0,
        mode: "string"
    })
}, (table)=>[
        (0, _pgcore.index)("ix_comentarios_publicacion").using("btree", table.publicacionId.asc().nullsLast().op("timestamp_ops"), table.creadoEn.asc().nullsLast().op("timestamp_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.autorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_comentarios_publicacion_autor"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.publicacionId
            ],
            foreignColumns: [
                publicacionesAula.id
            ],
            name: "fk_comentarios_publicacion_publicacion"
        }).onDelete("cascade"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.ocultadoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_comentarios_publicacion_ocultado_por"
        })
    ]);
const mensajesChat = (0, _pgcore.pgTable)("mensajes_chat", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    cursoSeccionId: (0, _pgcore.uuid)("curso_seccion_id").notNull(),
    emisorId: (0, _pgcore.uuid)("emisor_id").notNull(),
    receptorId: (0, _pgcore.uuid)("receptor_id"),
    contenido: (0, _pgcore.varchar)({
        length: 2000
    }).notNull(),
    adjuntoUrl: (0, _pgcore.varchar)("adjunto_url", {
        length: 500
    }),
    vigente: (0, _pgcore.boolean)().default(true).notNull(),
    ocultadoPorId: (0, _pgcore.uuid)("ocultado_por_id"),
    ocultadoEn: (0, _pgcore.timestamp)("ocultado_en", {
        precision: 0,
        mode: "string"
    }),
    motivoOcultamiento: (0, _pgcore.varchar)("motivo_ocultamiento", {
        length: 255
    }),
    enviadoEn: (0, _pgcore.timestamp)("enviado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    leidoEn: (0, _pgcore.timestamp)("leido_en", {
        precision: 0,
        mode: "string"
    }),
    eliminadoEn: (0, _pgcore.timestamp)("eliminado_en", {
        precision: 0,
        mode: "string"
    })
}, (table)=>[
        (0, _pgcore.index)("ix_mensajes_chat_curso_fecha").using("btree", table.cursoSeccionId.asc().nullsLast().op("timestamp_ops"), table.enviadoEn.asc().nullsLast().op("timestamp_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.cursoSeccionId
            ],
            foreignColumns: [
                cursosSeccion.id
            ],
            name: "fk_mensajes_chat_curso_seccion"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.emisorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_mensajes_chat_emisor"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.receptorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_mensajes_chat_receptor"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.ocultadoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_mensajes_chat_ocultado_por"
        }),
        (0, _pgcore.check)("ck_mensajes_chat_receptor", (0, _drizzleorm.sql)`(receptor_id IS NULL) OR (receptor_id <> emisor_id)`)
    ]);
const chatLecturas = (0, _pgcore.pgTable)("chat_lecturas", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    cursoSeccionId: (0, _pgcore.uuid)("curso_seccion_id").notNull(),
    usuarioId: (0, _pgcore.uuid)("usuario_id").notNull(),
    ultimoLeidoEn: (0, _pgcore.timestamp)("ultimo_leido_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_chat_lecturas_curso_usuario").on(table.cursoSeccionId, table.usuarioId),
        (0, _pgcore.index)("ix_chat_lecturas_curso_usuario").using("btree", table.cursoSeccionId.asc().nullsLast().op("timestamp_ops"), table.usuarioId.asc().nullsLast().op("timestamp_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.cursoSeccionId
            ],
            foreignColumns: [
                cursosSeccion.id
            ],
            name: "fk_chat_lecturas_curso_seccion"
        }).onDelete("cascade"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.usuarioId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_chat_lecturas_usuario"
        }).onDelete("cascade")
    ]);
const actividadAula = (0, _pgcore.pgTable)("actividad_aula", {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: (0, _pgcore.bigint)({
        mode: "number"
    }).primaryKey().generatedAlwaysAsIdentity({
        name: "actividad_aula_id_seq",
        startWith: 1,
        increment: 1,
        minValue: 1,
        cache: 1
    }),
    matriculaId: (0, _pgcore.uuid)("matricula_id").notNull(),
    materialId: (0, _pgcore.uuid)("material_id"),
    tareaId: (0, _pgcore.uuid)("tarea_id"),
    accion: (0, _pgcore.varchar)({
        length: 20
    }).notNull(),
    registradoEn: (0, _pgcore.timestamp)("registrado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_actividad_aula_matricula").using("btree", table.matriculaId.asc().nullsLast().op("timestamp_ops"), table.registradoEn.asc().nullsLast().op("timestamp_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.materialId
            ],
            foreignColumns: [
                materiales.id
            ],
            name: "fk_actividad_aula_material"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.matriculaId
            ],
            foreignColumns: [
                matriculas.id
            ],
            name: "fk_actividad_aula_matricula"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.tareaId
            ],
            foreignColumns: [
                tareas.id
            ],
            name: "fk_actividad_aula_tarea"
        }),
        (0, _pgcore.check)("ck_actividad_aula_accion", (0, _drizzleorm.sql)`(accion)::text = ANY ((ARRAY['visualizo'::character varying, 'descargo'::character varying, 'abrio'::character varying, 'completo'::character varying])::text[])`),
        (0, _pgcore.check)("ck_actividad_aula_recurso", (0, _drizzleorm.sql)`num_nonnulls(material_id, tarea_id) = 1`)
    ]);
const institucion = (0, _pgcore.pgTable)("institucion", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    filaUnica: (0, _pgcore.boolean)("fila_unica").default(true).notNull(),
    nombre: (0, _pgcore.varchar)({
        length: 150
    }).notNull(),
    codigoModular: (0, _pgcore.varchar)("codigo_modular", {
        length: 20
    }).notNull(),
    codigoLocal: (0, _pgcore.varchar)("codigo_local", {
        length: 20
    }),
    tipoGestion: (0, _pgcore.varchar)("tipo_gestion", {
        length: 20
    }).notNull(),
    ugel: (0, _pgcore.varchar)({
        length: 100
    }),
    dre: (0, _pgcore.varchar)({
        length: 100
    }),
    director: (0, _pgcore.varchar)({
        length: 150
    }),
    direccion: (0, _pgcore.varchar)({
        length: 255
    }).notNull(),
    distrito: (0, _pgcore.varchar)({
        length: 100
    }),
    provincia: (0, _pgcore.varchar)({
        length: 100
    }),
    departamento: (0, _pgcore.varchar)({
        length: 100
    }),
    telefono: (0, _pgcore.varchar)({
        length: 20
    }),
    correo: (0, _pgcore.varchar)({
        length: 100
    }),
    logoUrl: (0, _pgcore.varchar)("logo_url", {
        length: 255
    }),
    latitud: (0, _pgcore.numeric)({
        precision: 10,
        scale: 7
    }),
    longitud: (0, _pgcore.numeric)({
        precision: 10,
        scale: 7
    }),
    radioGeocercaM: (0, _pgcore.integer)("radio_geocerca_m").default(120).notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_institucion_fila_unica").on(table.filaUnica),
        (0, _pgcore.check)("ck_institucion_fila_unica", (0, _drizzleorm.sql)`CHECK (fila_unica)`),
        (0, _pgcore.check)("ck_institucion_radio", (0, _drizzleorm.sql)`radio_geocerca_m > 0`),
        (0, _pgcore.check)("ck_institucion_tipo_gestion", (0, _drizzleorm.sql)`(tipo_gestion)::text = ANY ((ARRAY['publica'::character varying, 'privada'::character varying, 'convenio'::character varying])::text[])`)
    ]);
const estudianteApoderados = (0, _pgcore.pgTable)("estudiante_apoderados", {
    estudianteId: (0, _pgcore.uuid)("estudiante_id").notNull(),
    apoderadoId: (0, _pgcore.uuid)("apoderado_id").notNull(),
    parentesco: (0, _pgcore.varchar)({
        length: 20
    }).notNull(),
    esPrincipal: (0, _pgcore.boolean)("es_principal").default(false).notNull(),
    viveConEstudiante: (0, _pgcore.boolean)("vive_con_estudiante").default(false).notNull(),
    autorizadoRecoger: (0, _pgcore.boolean)("autorizado_recoger").default(false).notNull(),
    contactoEmergencia: (0, _pgcore.boolean)("contacto_emergencia").default(false).notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.uniqueIndex)("ux_estudiante_apoderados_principal").using("btree", table.estudianteId.asc().nullsLast().op("uuid_ops")).where((0, _drizzleorm.sql)`es_principal`),
        (0, _pgcore.foreignKey)({
            columns: [
                table.apoderadoId
            ],
            foreignColumns: [
                apoderados.id
            ],
            name: "fk_estudiante_apoderados_apoderado"
        }).onDelete("cascade"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.estudianteId
            ],
            foreignColumns: [
                estudiantes.id
            ],
            name: "fk_estudiante_apoderados_estudiante"
        }).onDelete("cascade"),
        (0, _pgcore.primaryKey)({
            columns: [
                table.estudianteId,
                table.apoderadoId
            ],
            name: "pk_estudiante_apoderados"
        })
    ]);
const variablesSistema = (0, _pgcore.pgTable)("variables_sistema", {
    id: (0, _pgcore.integer)().primaryKey().generatedAlwaysAsIdentity(),
    codigo: (0, _pgcore.varchar)({
        length: 60
    }).notNull(),
    descripcion: (0, _pgcore.varchar)({
        length: 255
    }).notNull(),
    modulo: (0, _pgcore.varchar)({
        length: 30
    }).notNull(),
    tipo: (0, _pgcore.varchar)({
        length: 10
    }).notNull(),
    valor: (0, _pgcore.text)().notNull(),
    unidad: (0, _pgcore.varchar)({
        length: 20
    }),
    valorMinimo: (0, _pgcore.numeric)("valor_minimo", {
        precision: 18,
        scale: 4
    }),
    valorMaximo: (0, _pgcore.numeric)("valor_maximo", {
        precision: 18,
        scale: 4
    }),
    editable: (0, _pgcore.boolean)().default(true).notNull(),
    cargaEnAplicacion: (0, _pgcore.boolean)("carga_en_aplicacion").default(true).notNull(),
    vigente: (0, _pgcore.boolean)().default(true).notNull(),
    motivoCambio: (0, _pgcore.varchar)("motivo_cambio", {
        length: 500
    }),
    actualizadoPorId: (0, _pgcore.uuid)("actualizado_por_id"),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.uniqueIndex)("ux_variables_sistema_vigente").on(table.codigo).where((0, _drizzleorm.sql)`vigente = true`),
        (0, _pgcore.foreignKey)({
            columns: [
                table.actualizadoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_variables_sistema_actualizado_por"
        }),
        (0, _pgcore.check)("ck_variables_sistema_tipo", (0, _drizzleorm.sql)`(tipo)::text = ANY ((ARRAY['texto'::character varying, 'entero'::character varying, 'decimal'::character varying, 'booleano'::character varying, 'fecha'::character varying, 'hora'::character varying, 'lista'::character varying])::text[])`)
    ]);
const indicadoresPretest = (0, _pgcore.pgTable)("indicadores_pretest", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    indicador: (0, _pgcore.varchar)({
        length: 10
    }).notNull(),
    periodoDescrito: (0, _pgcore.varchar)("periodo_descrito", {
        length: 120
    }).notNull(),
    fechaInicio: (0, _pgcore.date)("fecha_inicio").notNull(),
    fechaFin: (0, _pgcore.date)("fecha_fin").notNull(),
    numerador: (0, _pgcore.integer)().notNull(),
    denominador: (0, _pgcore.integer)().notNull(),
    porcentaje: (0, _pgcore.numeric)({
        precision: 5,
        scale: 2
    }).notNull(),
    fuente: (0, _pgcore.varchar)({
        length: 500
    }).notNull(),
    vigente: (0, _pgcore.boolean)().default(true).notNull(),
    registradoPorId: (0, _pgcore.uuid)("registrado_por_id"),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.uniqueIndex)("uq_indicadores_pretest_vigente").on(table.indicador).where((0, _drizzleorm.sql)`vigente = true`),
        (0, _pgcore.foreignKey)({
            columns: [
                table.registradoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_indicadores_pretest_registrado_por"
        }),
        (0, _pgcore.check)("ck_indicadores_pretest_fechas", (0, _drizzleorm.sql)`fecha_fin >= fecha_inicio`),
        (0, _pgcore.check)("ck_indicadores_pretest_numerador", (0, _drizzleorm.sql)`numerador >= 0`),
        (0, _pgcore.check)("ck_indicadores_pretest_denominador", (0, _drizzleorm.sql)`denominador > 0`),
        (0, _pgcore.check)("ck_indicadores_pretest_num_den", (0, _drizzleorm.sql)`numerador <= denominador`),
        (0, _pgcore.check)("ck_indicadores_pretest_fuente", (0, _drizzleorm.sql)`length(btrim(fuente::text)) > 0`),
        (0, _pgcore.check)("ck_indicadores_pretest_indicador", (0, _drizzleorm.sql)`(indicador)::text = ANY ((ARRAY['CSP'::character varying, 'ISA'::character varying, 'IGM'::character varying])::text[])`)
    ]);
const medicionesBimestre = (0, _pgcore.pgTable)("mediciones_bimestre", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    periodoId: (0, _pgcore.uuid)("periodo_id").notNull(),
    version: (0, _pgcore.smallint)().default(1).notNull(),
    vigente: (0, _pgcore.boolean)().default(true).notNull(),
    motivoCambio: (0, _pgcore.varchar)("motivo_cambio", {
        length: 500
    }),
    cerradaPorId: (0, _pgcore.uuid)("cerrada_por_id"),
    cerradaEn: (0, _pgcore.timestamp)("cerrada_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.uniqueIndex)("uq_mediciones_bimestre_vigente").on(table.periodoId).where((0, _drizzleorm.sql)`vigente = true`),
        (0, _pgcore.foreignKey)({
            columns: [
                table.periodoId
            ],
            foreignColumns: [
                periodosAcademicos.id
            ],
            name: "fk_mediciones_bimestre_periodo"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.cerradaPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_mediciones_bimestre_cerrada_por"
        }),
        (0, _pgcore.check)("ck_mediciones_bimestre_version", (0, _drizzleorm.sql)`version >= 1`),
        (0, _pgcore.check)("ck_mediciones_bimestre_motivo", (0, _drizzleorm.sql)`version = 1 OR motivo_cambio IS NOT NULL`)
    ]);
const medicionesBimestreIndicadores = (0, _pgcore.pgTable)("mediciones_bimestre_indicadores", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    medicionId: (0, _pgcore.uuid)("medicion_id").notNull(),
    indicador: (0, _pgcore.varchar)({
        length: 10
    }).notNull(),
    numerador: (0, _pgcore.integer)().notNull(),
    denominador: (0, _pgcore.integer)().notNull(),
    porcentaje: (0, _pgcore.numeric)({
        precision: 5,
        scale: 2
    }).notNull(),
    desglose: (0, _pgcore.jsonb)().default({}).notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_mediciones_bimestre_ind").on(table.medicionId, table.indicador),
        (0, _pgcore.foreignKey)({
            columns: [
                table.medicionId
            ],
            foreignColumns: [
                medicionesBimestre.id
            ],
            name: "fk_mediciones_bimestre_ind_medicion"
        }).onDelete("cascade"),
        (0, _pgcore.check)("ck_mediciones_bimestre_ind_tipo", (0, _drizzleorm.sql)`(indicador)::text = ANY ((ARRAY['CSP'::character varying, 'ISA'::character varying, 'IGM'::character varying])::text[])`),
        (0, _pgcore.check)("ck_mediciones_bimestre_ind_num", (0, _drizzleorm.sql)`numerador >= 0`),
        (0, _pgcore.check)("ck_mediciones_bimestre_ind_den", (0, _drizzleorm.sql)`denominador >= 0`)
    ]);
const suscripcionesPush = (0, _pgcore.pgTable)("suscripciones_push", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    usuarioId: (0, _pgcore.uuid)("usuario_id").notNull(),
    endpoint: (0, _pgcore.text)().notNull(),
    p256dh: (0, _pgcore.text)().notNull(),
    auth: (0, _pgcore.text)().notNull(),
    dispositivo: (0, _pgcore.varchar)({
        length: 150
    }),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.uniqueIndex)("ux_suscripciones_push_endpoint").on(table.endpoint),
        (0, _pgcore.index)("ix_suscripciones_push_usuario").on(table.usuarioId),
        (0, _pgcore.foreignKey)({
            columns: [
                table.usuarioId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_suscripciones_push_usuario"
        }).onDelete("cascade")
    ]);
const alertasSesionEnviadas = (0, _pgcore.pgTable)("alertas_sesion_enviadas", {
    clave: (0, _pgcore.varchar)({
        length: 120
    }).primaryKey().notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
});
const compromisosConsolidado = (0, _pgcore.pgTable)("compromisos_consolidado", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    compromisoId: (0, _pgcore.uuid)("compromiso_id").notNull(),
    consolidadoId: (0, _pgcore.uuid)("consolidado_id").notNull(),
    docenteId: (0, _pgcore.uuid)("docente_id").notNull(),
    version: (0, _pgcore.smallint)().default(1).notNull(),
    vigente: (0, _pgcore.boolean)().default(true).notNull(),
    descripcion: (0, _pgcore.varchar)({
        length: 500
    }).notNull(),
    fechaRevision: (0, _pgcore.date)("fecha_revision").notNull(),
    estado: (0, _pgcore.varchar)({
        length: 15
    }).default("pendiente").notNull(),
    observacionCierre: (0, _pgcore.varchar)("observacion_cierre", {
        length: 500
    }),
    cerradoPorId: (0, _pgcore.uuid)("cerrado_por_id"),
    cerradoEn: (0, _pgcore.timestamp)("cerrado_en", {
        precision: 0,
        mode: "string"
    }),
    enteradoEn: (0, _pgcore.timestamp)("enterado_en", {
        precision: 0,
        mode: "string"
    }),
    anulado: (0, _pgcore.boolean)().default(false).notNull(),
    motivoAnulacion: (0, _pgcore.varchar)("motivo_anulacion", {
        length: 500
    }),
    anuladoPorId: (0, _pgcore.uuid)("anulado_por_id"),
    anuladoEn: (0, _pgcore.timestamp)("anulado_en", {
        precision: 0,
        mode: "string"
    }),
    creadoPorId: (0, _pgcore.uuid)("creado_por_id").notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.uniqueIndex)("ux_compromisos_consolidado_vigente").on(table.compromisoId).where((0, _drizzleorm.sql)`vigente = true`),
        (0, _pgcore.index)("ix_compromisos_consolidado_consolidado").on(table.consolidadoId),
        (0, _pgcore.index)("ix_compromisos_consolidado_docente").on(table.docenteId),
        (0, _pgcore.check)("ck_compromisos_consolidado_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['pendiente'::character varying, 'cumplido'::character varying, 'no_cumplido'::character varying])::text[])`)
    ]);
const instrumentosObservacion = (0, _pgcore.pgTable)("instrumentos_observacion", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    codigo: (0, _pgcore.varchar)({
        length: 60
    }).notNull(),
    nombre: (0, _pgcore.varchar)({
        length: 150
    }).notNull(),
    fuente: (0, _pgcore.varchar)({
        length: 250
    }),
    contenido: (0, _pgcore.jsonb)().notNull(),
    vigente: (0, _pgcore.boolean)().default(false).notNull(),
    creadoPorId: (0, _pgcore.uuid)("creado_por_id"),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_instrumentos_observacion_codigo").on(table.codigo),
        (0, _pgcore.uniqueIndex)("ux_instrumentos_observacion_vigente").on(table.vigente).where((0, _drizzleorm.sql)`vigente = true`)
    ]);
const observacionesAula = (0, _pgcore.pgTable)("observaciones_aula", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    docenteId: (0, _pgcore.uuid)("docente_id").notNull(),
    cursoSeccionId: (0, _pgcore.uuid)("curso_seccion_id").notNull(),
    horarioId: (0, _pgcore.uuid)("horario_id"),
    sesionClaseId: (0, _pgcore.uuid)("sesion_clase_id"),
    periodoId: (0, _pgcore.uuid)("periodo_id").notNull(),
    observadorUsuarioId: (0, _pgcore.uuid)("observador_usuario_id").notNull(),
    instrumentoId: (0, _pgcore.uuid)("instrumento_id").notNull(),
    observacionAnteriorId: (0, _pgcore.uuid)("observacion_anterior_id"),
    fecha: (0, _pgcore.date)().notNull(),
    horaInicioProgramada: (0, _pgcore.time)("hora_inicio_programada", {
        precision: 0
    }).notNull(),
    horaFinProgramada: (0, _pgcore.time)("hora_fin_programada", {
        precision: 0
    }).notNull(),
    estado: (0, _pgcore.varchar)({
        length: 20
    }).default("programada").notNull(),
    avisadoEn: (0, _pgcore.timestamp)("avisado_en", {
        precision: 0,
        mode: "string"
    }),
    horaInicioReal: (0, _pgcore.time)("hora_inicio_real", {
        precision: 0
    }),
    horaFinReal: (0, _pgcore.time)("hora_fin_real", {
        precision: 0
    }),
    minutosTotales: (0, _pgcore.smallint)("minutos_totales"),
    estudiantesPresentes: (0, _pgcore.smallint)("estudiantes_presentes"),
    notasCerradasEn: (0, _pgcore.timestamp)("notas_cerradas_en", {
        precision: 0,
        mode: "string"
    }),
    calificadaEn: (0, _pgcore.timestamp)("calificada_en", {
        precision: 0,
        mode: "string"
    }),
    retroFecha: (0, _pgcore.date)("retro_fecha"),
    retroHoraInicio: (0, _pgcore.time)("retro_hora_inicio", {
        precision: 0
    }),
    retroHoraFin: (0, _pgcore.time)("retro_hora_fin", {
        precision: 0
    }),
    retroResumen: (0, _pgcore.varchar)("retro_resumen", {
        length: 2000
    }),
    retroalimentadaEn: (0, _pgcore.timestamp)("retroalimentada_en", {
        precision: 0,
        mode: "string"
    }),
    enteradoEn: (0, _pgcore.timestamp)("enterado_en", {
        precision: 0,
        mode: "string"
    }),
    motivoCancelacion: (0, _pgcore.varchar)("motivo_cancelacion", {
        length: 500
    }),
    canceladaEn: (0, _pgcore.timestamp)("cancelada_en", {
        precision: 0,
        mode: "string"
    }),
    canceladaPorId: (0, _pgcore.uuid)("cancelada_por_id"),
    creadoPorId: (0, _pgcore.uuid)("creado_por_id").notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_observaciones_aula_docente").on(table.docenteId, table.fecha),
        (0, _pgcore.index)("ix_observaciones_aula_observador").on(table.observadorUsuarioId, table.fecha),
        (0, _pgcore.index)("ix_observaciones_aula_periodo").on(table.periodoId),
        (0, _pgcore.check)("ck_observaciones_aula_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['programada'::character varying, 'en_observacion'::character varying, 'notas_cerradas'::character varying, 'calificada'::character varying, 'retroalimentada'::character varying, 'cancelada'::character varying])::text[])`),
        (0, _pgcore.check)("ck_observaciones_aula_horas", (0, _drizzleorm.sql)`hora_fin_programada > hora_inicio_programada`)
    ]);
const observacionesAulaCambios = (0, _pgcore.pgTable)("observaciones_aula_cambios", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    observacionId: (0, _pgcore.uuid)("observacion_id").notNull(),
    tipo: (0, _pgcore.varchar)({
        length: 15
    }).notNull(),
    fechaAnterior: (0, _pgcore.date)("fecha_anterior"),
    horaAnterior: (0, _pgcore.time)("hora_anterior", {
        precision: 0
    }),
    fechaNueva: (0, _pgcore.date)("fecha_nueva"),
    horaNueva: (0, _pgcore.time)("hora_nueva", {
        precision: 0
    }),
    motivo: (0, _pgcore.varchar)({
        length: 500
    }).notNull(),
    usuarioId: (0, _pgcore.uuid)("usuario_id").notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_observaciones_aula_cambios_obs").on(table.observacionId)
    ]);
const observacionesAulaNotas = (0, _pgcore.pgTable)("observaciones_aula_notas", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    observacionId: (0, _pgcore.uuid)("observacion_id").notNull(),
    desempeno: (0, _pgcore.smallint)().notNull(),
    aspecto: (0, _pgcore.varchar)({
        length: 150
    }),
    texto: (0, _pgcore.varchar)({
        length: 1000
    }).notNull(),
    horaAproximada: (0, _pgcore.time)("hora_aproximada", {
        precision: 0
    }),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_observaciones_aula_notas_obs").on(table.observacionId, table.desempeno)
    ]);
const observacionesAulaCalificaciones = (0, _pgcore.pgTable)("observaciones_aula_calificaciones", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    observacionId: (0, _pgcore.uuid)("observacion_id").notNull(),
    desempeno: (0, _pgcore.smallint)().notNull(),
    nivel: (0, _pgcore.smallint)().notNull(),
    fundamento: (0, _pgcore.varchar)({
        length: 1000
    }).notNull(),
    version: (0, _pgcore.smallint)().default(1).notNull(),
    vigente: (0, _pgcore.boolean)().default(true).notNull(),
    motivoCambio: (0, _pgcore.varchar)("motivo_cambio", {
        length: 500
    }),
    creadoPorId: (0, _pgcore.uuid)("creado_por_id").notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.uniqueIndex)("ux_observaciones_aula_calif_vigente").on(table.observacionId, table.desempeno).where((0, _drizzleorm.sql)`vigente = true`)
    ]);
const observacionesAulaCompromisos = (0, _pgcore.pgTable)("observaciones_aula_compromisos", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    compromisoId: (0, _pgcore.uuid)("compromiso_id").notNull(),
    observacionId: (0, _pgcore.uuid)("observacion_id").notNull(),
    desempeno: (0, _pgcore.smallint)().notNull(),
    descripcion: (0, _pgcore.varchar)({
        length: 500
    }).notNull(),
    fechaRevision: (0, _pgcore.date)("fecha_revision").notNull(),
    estado: (0, _pgcore.varchar)({
        length: 15
    }).default("pendiente").notNull(),
    observacionCierre: (0, _pgcore.varchar)("observacion_cierre", {
        length: 500
    }),
    cerradoPorId: (0, _pgcore.uuid)("cerrado_por_id"),
    cerradoEn: (0, _pgcore.timestamp)("cerrado_en", {
        precision: 0,
        mode: "string"
    }),
    version: (0, _pgcore.smallint)().default(1).notNull(),
    vigente: (0, _pgcore.boolean)().default(true).notNull(),
    motivoCambio: (0, _pgcore.varchar)("motivo_cambio", {
        length: 500
    }),
    creadoPorId: (0, _pgcore.uuid)("creado_por_id").notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.uniqueIndex)("ux_observaciones_aula_comp_vigente").on(table.compromisoId).where((0, _drizzleorm.sql)`vigente = true`),
        (0, _pgcore.index)("ix_observaciones_aula_comp_obs").on(table.observacionId)
    ]);
const observacionesAulaComentarios = (0, _pgcore.pgTable)("observaciones_aula_comentarios", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    observacionId: (0, _pgcore.uuid)("observacion_id").notNull(),
    texto: (0, _pgcore.varchar)({
        length: 1000
    }).notNull(),
    usuarioId: (0, _pgcore.uuid)("usuario_id").notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_observaciones_aula_comentarios_obs").on(table.observacionId)
    ]);
const observacionesAulaArchivos = (0, _pgcore.pgTable)("observaciones_aula_archivos", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    observacionId: (0, _pgcore.uuid)("observacion_id").notNull(),
    url: (0, _pgcore.varchar)({
        length: 255
    }).notNull(),
    nombreOriginal: (0, _pgcore.varchar)("nombre_original", {
        length: 255
    }),
    retirado: (0, _pgcore.boolean)().default(false).notNull(),
    subidoPorId: (0, _pgcore.uuid)("subido_por_id").notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_observaciones_aula_archivos_obs").on(table.observacionId)
    ]);
const areasCurriculares = (0, _pgcore.pgTable)("areas_curriculares", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    codigo: (0, _pgcore.varchar)({
        length: 30
    }).notNull(),
    nombre: (0, _pgcore.varchar)({
        length: 100
    }).notNull(),
    orden: (0, _pgcore.smallint)().default(0).notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_areas_curriculares_codigo").on(table.codigo)
    ]);
const competenciasCurriculares = (0, _pgcore.pgTable)("competencias_curriculares", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    numero: (0, _pgcore.smallint)().notNull(),
    areaId: (0, _pgcore.uuid)("area_id").references(()=>areasCurriculares.id),
    tipo: (0, _pgcore.varchar)({
        length: 12
    }).default("area").notNull(),
    nombre: (0, _pgcore.varchar)({
        length: 500
    }).notNull(),
    activo: (0, _pgcore.boolean)().default(true).notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_competencias_curriculares_numero").on(table.numero),
        (0, _pgcore.index)("ix_competencias_curriculares_area").on(table.areaId),
        (0, _pgcore.check)("ck_competencias_curriculares_tipo", (0, _drizzleorm.sql)`tipo IN ('area', 'transversal')`),
        (0, _pgcore.check)("ck_competencias_curriculares_area", (0, _drizzleorm.sql)`(tipo = 'transversal') = (area_id IS NULL)`)
    ]);
const capacidadesCurriculares = (0, _pgcore.pgTable)("capacidades_curriculares", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    competenciaId: (0, _pgcore.uuid)("competencia_id").notNull().references(()=>competenciasCurriculares.id),
    orden: (0, _pgcore.smallint)().notNull(),
    nombre: (0, _pgcore.varchar)({
        length: 500
    }).notNull(),
    // RF-026: se da de baja sin borrar
    activo: (0, _pgcore.boolean)().default(true).notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_capacidades_curriculares_orden").on(table.competenciaId, table.orden)
    ]);
const desempenosCurriculares = (0, _pgcore.pgTable)("desempenos_curriculares", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    competenciaId: (0, _pgcore.uuid)("competencia_id").notNull().references(()=>competenciasCurriculares.id),
    grado: (0, _pgcore.smallint)().notNull(),
    orden: (0, _pgcore.smallint)().notNull(),
    texto: (0, _pgcore.text)().notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_desempenos_curriculares_orden").on(table.competenciaId, table.grado, table.orden),
        (0, _pgcore.check)("ck_desempenos_curriculares_grado", (0, _drizzleorm.sql)`grado BETWEEN 1 AND 5`)
    ]);
const enfoquesTransversales = (0, _pgcore.pgTable)("enfoques_transversales", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    orden: (0, _pgcore.smallint)().notNull(),
    nombre: (0, _pgcore.varchar)({
        length: 150
    }).notNull(),
    // RF-026: se da de baja sin borrar
    activo: (0, _pgcore.boolean)().default(true).notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_enfoques_transversales_nombre").on(table.nombre)
    ]);
const enfoquesValores = (0, _pgcore.pgTable)("enfoques_valores", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    enfoqueId: (0, _pgcore.uuid)("enfoque_id").notNull().references(()=>enfoquesTransversales.id),
    orden: (0, _pgcore.smallint)().notNull(),
    nombre: (0, _pgcore.varchar)({
        length: 150
    }).notNull(),
    // RF-026: se da de baja sin borrar
    activo: (0, _pgcore.boolean)().default(true).notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_enfoques_valores_orden").on(table.enfoqueId, table.orden)
    ]);
const enfoquesAccionesObservables = (0, _pgcore.pgTable)("enfoques_acciones_observables", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    valorId: (0, _pgcore.uuid)("valor_id").notNull().references(()=>enfoquesValores.id),
    orden: (0, _pgcore.smallint)().notNull(),
    texto: (0, _pgcore.text)().notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_enfoques_acciones_orden").on(table.valorId, table.orden)
    ]);
const catalogoSesionOpciones = (0, _pgcore.pgTable)("catalogo_sesion_opciones", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    tipo: (0, _pgcore.varchar)({
        length: 30
    }).notNull(),
    codigo: (0, _pgcore.varchar)({
        length: 60
    }).notNull(),
    nombre: (0, _pgcore.varchar)({
        length: 300
    }).notNull(),
    orden: (0, _pgcore.smallint)().default(0).notNull(),
    activo: (0, _pgcore.boolean)().default(true).notNull(),
    // RF-026: vigencia opcional del valor
    vigenteDesde: (0, _pgcore.date)("vigente_desde"),
    vigenteHasta: (0, _pgcore.date)("vigente_hasta")
}, (table)=>[
        (0, _pgcore.unique)("uq_catalogo_sesion_opciones").on(table.tipo, table.codigo),
        (0, _pgcore.check)("ck_catalogo_sesion_opciones_tipo", (0, _drizzleorm.sql)`tipo IN ('nivel_logro', 'instrumento_evaluacion', 'momento_didactico', 'tipo_material', 'referencia')`)
    ]);
const planificacionesSesion = (0, _pgcore.pgTable)("planificaciones_sesion", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    docenteId: (0, _pgcore.uuid)("docente_id").notNull().references(()=>docentes.id),
    cursoSeccionId: (0, _pgcore.uuid)("curso_seccion_id").notNull().references(()=>cursosSeccion.id),
    horarioId: (0, _pgcore.uuid)("horario_id").notNull().references(()=>horarios.id),
    sesionClaseId: (0, _pgcore.uuid)("sesion_clase_id").references(()=>sesionesClase.id),
    fecha: (0, _pgcore.date)().notNull(),
    numero: (0, _pgcore.smallint)(),
    unidad: (0, _pgcore.varchar)({
        length: 50
    }),
    titulo: (0, _pgcore.varchar)({
        length: 250
    }).notNull(),
    proposito: (0, _pgcore.text)(),
    evidencia: (0, _pgcore.text)(),
    criterios: (0, _pgcore.jsonb)().default([]).notNull(),
    // RF-024 V3: texto bajo cada indicador de la lista de cotejo, en el mismo orden que `criterios`
    criteriosDescripcion: (0, _pgcore.jsonb)("criterios_descripcion").default([]).notNull(),
    finalidad: (0, _pgcore.text)(),
    instrumentoCodigo: (0, _pgcore.varchar)("instrumento_codigo", {
        length: 60
    }),
    competenciasTransversales: (0, _pgcore.jsonb)("competencias_transversales").default([]).notNull(),
    enfoques: (0, _pgcore.jsonb)().default([]).notNull(),
    materiales: (0, _pgcore.jsonb)().default({}).notNull(),
    referencias: (0, _pgcore.jsonb)().default([]).notNull(),
    producto: (0, _pgcore.text)(),
    coordinador: (0, _pgcore.varchar)({
        length: 150
    }),
    acuerdos: (0, _pgcore.jsonb)().default([]).notNull(),
    mapaVisual: (0, _pgcore.jsonb)("mapa_visual").default([]).notNull(),
    mapaVisualTitulo: (0, _pgcore.varchar)("mapa_visual_titulo", {
        length: 150
    }),
    autoguardado: (0, _pgcore.boolean)().default(true).notNull(),
    seccionesAdicionales: (0, _pgcore.jsonb)("secciones_adicionales").default([]).notNull(),
    estado: (0, _pgcore.varchar)({
        length: 12
    }).default("borrador").notNull(),
    copiadaDeId: (0, _pgcore.uuid)("copiada_de_id"),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_planificaciones_sesion_bloque").on(table.horarioId, table.fecha),
        (0, _pgcore.index)("ix_planificaciones_sesion_docente").on(table.docenteId, table.fecha),
        (0, _pgcore.index)("ix_planificaciones_sesion_sesion").on(table.sesionClaseId),
        (0, _pgcore.check)("ck_planificaciones_sesion_estado", (0, _drizzleorm.sql)`estado IN ('borrador', 'lista', 'ejecutada')`)
    ]);
const planificacionesCompetencias = (0, _pgcore.pgTable)("planificaciones_competencias", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    planificacionId: (0, _pgcore.uuid)("planificacion_id").notNull().references(()=>planificacionesSesion.id, {
        onDelete: "cascade"
    }),
    orden: (0, _pgcore.smallint)().notNull(),
    competenciaId: (0, _pgcore.uuid)("competencia_id").notNull().references(()=>competenciasCurriculares.id),
    competenciaTexto: (0, _pgcore.varchar)("competencia_texto", {
        length: 500
    }).notNull(),
    capacidades: (0, _pgcore.jsonb)().default([]).notNull(),
    desempenos: (0, _pgcore.jsonb)().default([]).notNull(),
    campoTematico: (0, _pgcore.text)("campo_tematico")
}, (table)=>[
        (0, _pgcore.unique)("uq_planificaciones_competencias_orden").on(table.planificacionId, table.orden)
    ]);
const planificacionesMomentos = (0, _pgcore.pgTable)("planificaciones_momentos", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    planificacionId: (0, _pgcore.uuid)("planificacion_id").notNull().references(()=>planificacionesSesion.id, {
        onDelete: "cascade"
    }),
    momento: (0, _pgcore.varchar)({
        length: 12
    }).notNull(),
    actividades: (0, _pgcore.text)(),
    minutos: (0, _pgcore.smallint)()
}, (table)=>[
        (0, _pgcore.unique)("uq_planificaciones_momentos").on(table.planificacionId, table.momento),
        (0, _pgcore.check)("ck_planificaciones_momentos_momento", (0, _drizzleorm.sql)`momento IN ('inicio', 'desarrollo', 'cierre')`),
        (0, _pgcore.check)("ck_planificaciones_momentos_minutos", (0, _drizzleorm.sql)`minutos IS NULL OR minutos >= 0`)
    ]);
const planificacionesComentarios = (0, _pgcore.pgTable)("planificaciones_comentarios", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    planificacionId: (0, _pgcore.uuid)("planificacion_id").notNull().references(()=>planificacionesSesion.id, {
        onDelete: "cascade"
    }),
    usuarioId: (0, _pgcore.uuid)("usuario_id").notNull().references(()=>usuarios.id),
    texto: (0, _pgcore.varchar)({
        length: 2000
    }).notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_planificaciones_comentarios_plan").on(table.planificacionId)
    ]);
const sesionesComentarios = (0, _pgcore.pgTable)("sesiones_comentarios", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    sesionClaseId: (0, _pgcore.uuid)("sesion_clase_id").notNull().references(()=>sesionesClase.id, {
        onDelete: "cascade"
    }),
    usuarioId: (0, _pgcore.uuid)("usuario_id").notNull().references(()=>usuarios.id),
    /** Rol con el que comentó; queda aunque después cambie de cargo. */ rol: (0, _pgcore.varchar)({
        length: 60
    }).notNull(),
    texto: (0, _pgcore.varchar)({
        length: 2000
    }).notNull(),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_sesiones_comentarios_sesion").on(table.sesionClaseId, table.creadoEn)
    ]);
const sesionesVerificacionAula = (0, _pgcore.pgTable)("sesiones_verificacion_aula", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    sesionClaseId: (0, _pgcore.uuid)("sesion_clase_id").notNull().references(()=>sesionesClase.id),
    enAula: (0, _pgcore.boolean)("en_aula").notNull(),
    horaInicio: (0, _pgcore.time)("hora_inicio", {
        precision: 0
    }),
    horaFin: (0, _pgcore.time)("hora_fin", {
        precision: 0
    }),
    observacion: (0, _pgcore.varchar)({
        length: 500
    }),
    usuarioId: (0, _pgcore.uuid)("usuario_id").notNull().references(()=>usuarios.id),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_sesiones_verificacion_aula_sesion").on(table.sesionClaseId),
        (0, _pgcore.check)("ck_sesiones_verificacion_aula_horas", (0, _drizzleorm.sql)`hora_inicio IS NULL OR hora_fin IS NULL OR hora_fin > hora_inicio`)
    ]);
const asistenciaNovedades = (0, _pgcore.pgTable)("asistencia_novedades", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    personaId: (0, _pgcore.uuid)("persona_id").notNull(),
    tipo: (0, _pgcore.varchar)({
        length: 30
    }).notNull(),
    fechaDesde: (0, _pgcore.date)("fecha_desde").notNull(),
    fechaHasta: (0, _pgcore.date)("fecha_hasta").notNull(),
    /** Solo permisos: minutos cronológicos autorizados. */ minutos: (0, _pgcore.smallint)(),
    /** Documento que lo acredita (resolución, papeleta de permiso, constancia). */ documento: (0, _pgcore.varchar)({
        length: 150
    }).notNull(),
    observacion: (0, _pgcore.varchar)({
        length: 500
    }),
    /** Solo omisión de marca: cuál faltó («ingreso» o «salida»). */ marcaOmitida: (0, _pgcore.varchar)("marca_omitida", {
        length: 10
    }),
    /** Solo omisión de marca: cuándo se presentó el sustento (6.1.5). */ presentadoEn: (0, _pgcore.timestamp)("presentado_en", {
        precision: 0,
        mode: "string"
    }),
    registradoPorId: (0, _pgcore.uuid)("registrado_por_id").notNull(),
    registradoEn: (0, _pgcore.timestamp)("registrado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    anulada: (0, _pgcore.boolean)().default(false).notNull(),
    anuladaPorId: (0, _pgcore.uuid)("anulada_por_id"),
    anuladaEn: (0, _pgcore.timestamp)("anulada_en", {
        precision: 0,
        mode: "string"
    }),
    motivoAnulacion: (0, _pgcore.varchar)("motivo_anulacion", {
        length: 500
    })
}, (table)=>[
        (0, _pgcore.index)("ix_asistencia_novedades_persona_fechas").on(table.personaId, table.fechaDesde, table.fechaHasta),
        (0, _pgcore.foreignKey)({
            columns: [
                table.personaId
            ],
            foreignColumns: [
                personas.id
            ],
            name: "fk_asistencia_novedades_persona"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.registradoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_asistencia_novedades_registrado_por"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.anuladaPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_asistencia_novedades_anulada_por"
        }),
        (0, _pgcore.check)("ck_asistencia_novedades_fechas", (0, _drizzleorm.sql)`fecha_hasta >= fecha_desde`),
        (0, _pgcore.check)("ck_asistencia_novedades_minutos", (0, _drizzleorm.sql)`minutos IS NULL OR minutos > 0`),
        (0, _pgcore.check)("ck_asistencia_novedades_marca", (0, _drizzleorm.sql)`(tipo = 'omision_justificada') = (marca_omitida IS NOT NULL) AND (marca_omitida IS NULL OR marca_omitida IN ('ingreso', 'salida'))`)
    ]);
const pendientesProyecto = (0, _pgcore.pgTable)("pendientes_proyecto", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    codigo: (0, _pgcore.varchar)({
        length: 20
    }),
    titulo: (0, _pgcore.varchar)({
        length: 200
    }).notNull(),
    detalle: (0, _pgcore.text)(),
    responsable: (0, _pgcore.varchar)({
        length: 100
    }).notNull(),
    estado: (0, _pgcore.varchar)({
        length: 12
    }).default("pendiente").notNull(),
    respuesta: (0, _pgcore.text)(),
    actualizadoPorId: (0, _pgcore.uuid)("actualizado_por_id"),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.uniqueIndex)("ux_pendientes_proyecto_codigo").on((0, _drizzleorm.sql)`lower(codigo)`),
        (0, _pgcore.foreignKey)({
            columns: [
                table.actualizadoPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_pendientes_proyecto_actualizado_por"
        }),
        (0, _pgcore.check)("ck_pendientes_proyecto_estado", (0, _drizzleorm.sql)`estado IN ('pendiente', 'en_curso', 'resuelto', 'descartado')`)
    ]);
const autorizacionesBimestre = (0, _pgcore.pgTable)("autorizaciones_bimestre", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    periodoId: (0, _pgcore.uuid)("periodo_id").notNull(),
    motivo: (0, _pgcore.varchar)({
        length: 500
    }).notNull(),
    vigenteHasta: (0, _pgcore.date)("vigente_hasta").notNull(),
    otorgadaPorId: (0, _pgcore.uuid)("otorgada_por_id").notNull(),
    otorgadaEn: (0, _pgcore.timestamp)("otorgada_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    revocadaEn: (0, _pgcore.timestamp)("revocada_en", {
        precision: 0,
        mode: "string"
    }),
    revocadaPorId: (0, _pgcore.uuid)("revocada_por_id")
}, (table)=>[
        (0, _pgcore.index)("ix_autorizaciones_bimestre_periodo").on(table.periodoId, table.vigenteHasta),
        (0, _pgcore.foreignKey)({
            columns: [
                table.periodoId
            ],
            foreignColumns: [
                periodosAcademicos.id
            ],
            name: "fk_autorizaciones_bimestre_periodo"
        }).onDelete("cascade"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.otorgadaPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_autorizaciones_bimestre_otorgada_por"
        }),
        (0, _pgcore.foreignKey)({
            columns: [
                table.revocadaPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_autorizaciones_bimestre_revocada_por"
        })
    ]);
const justificacionesSesionHistorial = (0, _pgcore.pgTable)("justificaciones_sesion_historial", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    sesionClaseId: (0, _pgcore.uuid)("sesion_clase_id").notNull(),
    estado: (0, _pgcore.varchar)({
        length: 15
    }).notNull(),
    motivoCodigo: (0, _pgcore.varchar)("motivo_codigo", {
        length: 30
    }),
    motivo: (0, _pgcore.varchar)({
        length: 500
    }),
    documentoUrl: (0, _pgcore.varchar)("documento_url", {
        length: 255
    }),
    archivoUrl: (0, _pgcore.varchar)("archivo_url", {
        length: 255
    }),
    solicitadaEn: (0, _pgcore.timestamp)("solicitada_en", {
        precision: 0,
        mode: "string"
    }),
    resueltaPorId: (0, _pgcore.uuid)("resuelta_por_id"),
    // Rol con el que actuó; vacío en las resoluciones anteriores a la versión 7.0.
    resueltaRol: (0, _pgcore.varchar)("resuelta_rol", {
        length: 60
    }),
    resueltaEn: (0, _pgcore.timestamp)("resuelta_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    comentario: (0, _pgcore.varchar)({
        length: 500
    })
}, (table)=>[
        (0, _pgcore.index)("ix_justificaciones_sesion_historial_fecha").using("btree", table.resueltaEn.desc().nullsFirst().op("timestamp_ops")),
        (0, _pgcore.index)("ix_justificaciones_sesion_historial_sesion").using("btree", table.sesionClaseId.asc().nullsLast().op("uuid_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.sesionClaseId
            ],
            foreignColumns: [
                sesionesClase.id
            ],
            name: "fk_justificaciones_historial_sesion"
        }).onDelete("cascade"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.resueltaPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_justificaciones_historial_usuario"
        }),
        (0, _pgcore.check)("ck_justificaciones_historial_estado", (0, _drizzleorm.sql)`(estado)::text = ANY ((ARRAY['aprobada'::character varying, 'rechazada'::character varying])::text[])`)
    ]);
const clavesMarcado = (0, _pgcore.pgTable)("claves_marcado", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    personaId: (0, _pgcore.uuid)("persona_id").notNull(),
    codigo: (0, _pgcore.varchar)({
        length: 4
    }).notNull(),
    verificacionHash: (0, _pgcore.varchar)("verificacion_hash", {
        length: 64
    }).notNull(),
    longitudVerificacion: (0, _pgcore.smallint)("longitud_verificacion").notNull(),
    asignadaPorId: (0, _pgcore.uuid)("asignada_por_id"),
    asignadaEn: (0, _pgcore.timestamp)("asignada_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.uniqueIndex)("uq_claves_marcado_persona").on(table.personaId),
        (0, _pgcore.uniqueIndex)("uq_claves_marcado_codigo").on(table.codigo),
        (0, _pgcore.foreignKey)({
            columns: [
                table.personaId
            ],
            foreignColumns: [
                personas.id
            ],
            name: "fk_claves_marcado_persona"
        }).onDelete("cascade"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.asignadaPorId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_claves_marcado_asignada_por"
        })
    ]);
const valoresCatalogo = (0, _pgcore.pgTable)("valores_catalogo", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    lista: (0, _pgcore.varchar)({
        length: 40
    }).notNull(),
    // Lo asigna el sistema y no cambia: es lo que guardan los registros
    codigo: (0, _pgcore.varchar)({
        length: 40
    }).notNull(),
    nombre: (0, _pgcore.varchar)({
        length: 150
    }).notNull(),
    orden: (0, _pgcore.smallint)().default(0).notNull(),
    vigenteDesde: (0, _pgcore.date)("vigente_desde"),
    vigenteHasta: (0, _pgcore.date)("vigente_hasta"),
    activo: (0, _pgcore.boolean)().default(true).notNull(),
    /** Solo en los tipos de evento: si suspende clases por defecto. */ suspendeClases: (0, _pgcore.boolean)("suspende_clases"),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull(),
    actualizadoEn: (0, _pgcore.timestamp)("actualizado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.unique)("uq_valores_catalogo_codigo").on(table.lista, table.codigo),
        (0, _pgcore.uniqueIndex)("ux_valores_catalogo_nombre").on(table.lista, (0, _drizzleorm.sql)`lower(nombre)`),
        (0, _pgcore.check)("ck_valores_catalogo_vigencia", (0, _drizzleorm.sql)`vigente_hasta IS NULL OR vigente_desde IS NULL OR vigente_hasta >= vigente_desde`)
    ]);
const horariosObservaciones = (0, _pgcore.pgTable)("horarios_observaciones", {
    id: (0, _pgcore.uuid)().defaultRandom().primaryKey().notNull(),
    seccionId: (0, _pgcore.uuid)("seccion_id").notNull(),
    horarioId: (0, _pgcore.uuid)("horario_id"),
    diaSemana: (0, _pgcore.smallint)("dia_semana"),
    horaInicio: (0, _pgcore.varchar)("hora_inicio", {
        length: 5
    }),
    horaFin: (0, _pgcore.varchar)("hora_fin", {
        length: 5
    }),
    cursoNombre: (0, _pgcore.varchar)("curso_nombre", {
        length: 150
    }),
    usuarioId: (0, _pgcore.uuid)("usuario_id").notNull(),
    rolAutor: (0, _pgcore.varchar)("rol_autor", {
        length: 60
    }),
    tipo: (0, _pgcore.varchar)({
        length: 30
    }).default("observacion").notNull(),
    contenido: (0, _pgcore.text)().notNull(),
    documentoUrl: (0, _pgcore.varchar)("documento_url", {
        length: 500
    }),
    creadoEn: (0, _pgcore.timestamp)("creado_en", {
        precision: 0,
        mode: "string"
    }).default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`).notNull()
}, (table)=>[
        (0, _pgcore.index)("ix_horarios_observaciones_seccion_creado").using("btree", table.seccionId.asc().nullsLast().op("uuid_ops"), table.creadoEn.desc().nullsLast().op("timestamp_ops")),
        (0, _pgcore.index)("ix_horarios_observaciones_horario").using("btree", table.horarioId.asc().nullsLast().op("uuid_ops")),
        (0, _pgcore.foreignKey)({
            columns: [
                table.seccionId
            ],
            foreignColumns: [
                secciones.id
            ],
            name: "fk_horarios_observaciones_seccion"
        }).onDelete("cascade"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.horarioId
            ],
            foreignColumns: [
                horarios.id
            ],
            name: "fk_horarios_observaciones_horario"
        }).onDelete("set null"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.usuarioId
            ],
            foreignColumns: [
                usuarios.id
            ],
            name: "fk_horarios_observaciones_usuario"
        }),
        (0, _pgcore.check)("ck_horarios_observaciones_tipo", (0, _drizzleorm.sql)`tipo IN ('nota', 'observacion', 'cambio')`),
        (0, _pgcore.check)("ck_horarios_observaciones_contenido", (0, _drizzleorm.sql)`length(trim(contenido)) > 0`)
    ]);

//# sourceMappingURL=tables.js.map