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
    get actividadAulaRelations () {
        return actividadAulaRelations;
    },
    get aniosAcademicosRelations () {
        return aniosAcademicosRelations;
    },
    get apoderadosRelations () {
        return apoderadosRelations;
    },
    get asistenciasEstudianteRelations () {
        return asistenciasEstudianteRelations;
    },
    get ausenciasSesionRelations () {
        return ausenciasSesionRelations;
    },
    get calendarioEventosRelations () {
        return calendarioEventosRelations;
    },
    get chatLecturasRelations () {
        return chatLecturasRelations;
    },
    get comentariosPublicacionRelations () {
        return comentariosPublicacionRelations;
    },
    get comunicadosRelations () {
        return comunicadosRelations;
    },
    get consolidadosDocenteRelations () {
        return consolidadosDocenteRelations;
    },
    get credencialesRelations () {
        return credencialesRelations;
    },
    get cursosRelations () {
        return cursosRelations;
    },
    get cursosSeccionRelations () {
        return cursosSeccionRelations;
    },
    get docentesRelations () {
        return docentesRelations;
    },
    get entregasTareaRelations () {
        return entregasTareaRelations;
    },
    get equiposAutorizadosRelations () {
        return equiposAutorizadosRelations;
    },
    get estudianteApoderadosRelations () {
        return estudianteApoderadosRelations;
    },
    get estudiantesRelations () {
        return estudiantesRelations;
    },
    get evidenciasAusenciaRelations () {
        return evidenciasAusenciaRelations;
    },
    get gradosRelations () {
        return gradosRelations;
    },
    get horariosRelations () {
        return horariosRelations;
    },
    get incidenciasConductaRelations () {
        return incidenciasConductaRelations;
    },
    get libretaAlcancesRelations () {
        return libretaAlcancesRelations;
    },
    get libretaArchivosRelations () {
        return libretaArchivosRelations;
    },
    get libretasRelations () {
        return libretasRelations;
    },
    get marcacionesRelations () {
        return marcacionesRelations;
    },
    get materialesRelations () {
        return materialesRelations;
    },
    get matriculasRelations () {
        return matriculasRelations;
    },
    get mensajesChatRelations () {
        return mensajesChatRelations;
    },
    get menusRelations () {
        return menusRelations;
    },
    get modulosRelations () {
        return modulosRelations;
    },
    get notificacionesRelations () {
        return notificacionesRelations;
    },
    get observacionesEstudianteRelations () {
        return observacionesEstudianteRelations;
    },
    get opcionesPreguntaRelations () {
        return opcionesPreguntaRelations;
    },
    get periodosAcademicosRelations () {
        return periodosAcademicosRelations;
    },
    get personasRelations () {
        return personasRelations;
    },
    get planEstudiosRelations () {
        return planEstudiosRelations;
    },
    get preguntasTareaRelations () {
        return preguntasTareaRelations;
    },
    get publicacionesAulaRelations () {
        return publicacionesAulaRelations;
    },
    get rolMenusRelations () {
        return rolMenusRelations;
    },
    get rolesRelations () {
        return rolesRelations;
    },
    get seccionesRelations () {
        return seccionesRelations;
    },
    get sesionesClaseRelations () {
        return sesionesClaseRelations;
    },
    get sesionesRelations () {
        return sesionesRelations;
    },
    get solicitudesRevisionConsolidadoRelations () {
        return solicitudesRevisionConsolidadoRelations;
    },
    get tareasRelations () {
        return tareasRelations;
    },
    get turnosRelations () {
        return turnosRelations;
    },
    get unidadesAprendizajeRelations () {
        return unidadesAprendizajeRelations;
    },
    get usuariosRelations () {
        return usuariosRelations;
    },
    get variablesSistemaRelations () {
        return variablesSistemaRelations;
    }
});
const _relations = require("drizzle-orm/relations");
const _tables = require("./tables");
const modulosRelations = (0, _relations.relations)(_tables.modulos, ({ many })=>({
        menus: many(_tables.menus)
    }));
const menusRelations = (0, _relations.relations)(_tables.menus, ({ one, many })=>({
        modulo: one(_tables.modulos, {
            fields: [
                _tables.menus.moduloId
            ],
            references: [
                _tables.modulos.id
            ]
        }),
        menu: one(_tables.menus, {
            fields: [
                _tables.menus.menuPadreId
            ],
            references: [
                _tables.menus.id
            ],
            relationName: "menus_menuPadreId_menus_id"
        }),
        menus: many(_tables.menus, {
            relationName: "menus_menuPadreId_menus_id"
        }),
        rolMenus: many(_tables.rolMenus)
    }));
const usuariosRelations = (0, _relations.relations)(_tables.usuarios, ({ one, many })=>({
        persona: one(_tables.personas, {
            fields: [
                _tables.usuarios.personaId
            ],
            references: [
                _tables.personas.id
            ]
        }),
        role: one(_tables.roles, {
            fields: [
                _tables.usuarios.rolId
            ],
            references: [
                _tables.roles.id
            ]
        }),
        sesiones: many(_tables.sesiones),
        calendarioEventos: many(_tables.calendarioEventos),
        matriculas: many(_tables.matriculas),
        libretas: many(_tables.libretas),
        asistenciasEstudiantes: many(_tables.asistenciasEstudiante),
        marcaciones: many(_tables.marcaciones),
        ausenciasSesions: many(_tables.ausenciasSesion),
        consolidadosDocentes: many(_tables.consolidadosDocente),
        incidenciasConductas: many(_tables.incidenciasConducta),
        observacionesEstudiantes: many(_tables.observacionesEstudiante),
        comunicados: many(_tables.comunicados),
        notificaciones: many(_tables.notificaciones),
        entregasTareas: many(_tables.entregasTarea),
        publicacionesAulas: many(_tables.publicacionesAula, {
            relationName: "publicacionesAula_autorId_usuarios_id"
        }),
        publicacionesAulas_ocultadoPor: many(_tables.publicacionesAula, {
            relationName: "publicacionesAula_ocultadoPorId_usuarios_id"
        }),
        comentariosPublicacions: many(_tables.comentariosPublicacion, {
            relationName: "comentariosPublicacion_autorId_usuarios_id"
        }),
        comentariosPublicacions_ocultadoPor: many(_tables.comentariosPublicacion, {
            relationName: "comentariosPublicacion_ocultadoPorId_usuarios_id"
        }),
        mensajesChats_emisorId: many(_tables.mensajesChat, {
            relationName: "mensajesChat_emisorId_usuarios_id"
        }),
        mensajesChats_receptorId: many(_tables.mensajesChat, {
            relationName: "mensajesChat_receptorId_usuarios_id"
        }),
        mensajesChats_ocultadoPorId: many(_tables.mensajesChat, {
            relationName: "mensajesChat_ocultadoPorId_usuarios_id"
        }),
        chatLecturas: many(_tables.chatLecturas),
        equiposAutorizados: many(_tables.equiposAutorizados)
    }));
const equiposAutorizadosRelations = (0, _relations.relations)(_tables.equiposAutorizados, ({ one })=>({
        autorizadoPor: one(_tables.usuarios, {
            fields: [
                _tables.equiposAutorizados.autorizadoPorId
            ],
            references: [
                _tables.usuarios.id
            ]
        })
    }));
const personasRelations = (0, _relations.relations)(_tables.personas, ({ many })=>({
        usuarios: many(_tables.usuarios),
        docentes: many(_tables.docentes),
        estudiantes: many(_tables.estudiantes),
        apoderados: many(_tables.apoderados),
        credenciales: many(_tables.credenciales),
        marcaciones: many(_tables.marcaciones)
    }));
const rolesRelations = (0, _relations.relations)(_tables.roles, ({ many })=>({
        usuarios: many(_tables.usuarios),
        usuarioRoles: many(_tables.usuarioRoles),
        rolMenus: many(_tables.rolMenus)
    }));
const rolMenusRelations = (0, _relations.relations)(_tables.rolMenus, ({ one })=>({
        role: one(_tables.roles, {
            fields: [
                _tables.rolMenus.rolId
            ],
            references: [
                _tables.roles.id
            ]
        }),
        menu: one(_tables.menus, {
            fields: [
                _tables.rolMenus.menuId
            ],
            references: [
                _tables.menus.id
            ]
        })
    }));
const sesionesRelations = (0, _relations.relations)(_tables.sesiones, ({ one })=>({
        usuario: one(_tables.usuarios, {
            fields: [
                _tables.sesiones.usuarioId
            ],
            references: [
                _tables.usuarios.id
            ]
        })
    }));
const periodosAcademicosRelations = (0, _relations.relations)(_tables.periodosAcademicos, ({ one, many })=>({
        aniosAcademico: one(_tables.aniosAcademicos, {
            fields: [
                _tables.periodosAcademicos.anioAcademicoId
            ],
            references: [
                _tables.aniosAcademicos.id
            ]
        }),
        libretas: many(_tables.libretas),
        consolidadosDocentes: many(_tables.consolidadosDocente),
        incidenciasConductas: many(_tables.incidenciasConducta),
        unidadesAprendizajes: many(_tables.unidadesAprendizaje)
    }));
const aniosAcademicosRelations = (0, _relations.relations)(_tables.aniosAcademicos, ({ many })=>({
        periodosAcademicos: many(_tables.periodosAcademicos),
        calendarioEventos: many(_tables.calendarioEventos),
        secciones: many(_tables.secciones)
    }));
const calendarioEventosRelations = (0, _relations.relations)(_tables.calendarioEventos, ({ one })=>({
        aniosAcademico: one(_tables.aniosAcademicos, {
            fields: [
                _tables.calendarioEventos.anioAcademicoId
            ],
            references: [
                _tables.aniosAcademicos.id
            ]
        }),
        usuario: one(_tables.usuarios, {
            fields: [
                _tables.calendarioEventos.creadoPorId
            ],
            references: [
                _tables.usuarios.id
            ]
        })
    }));
const planEstudiosRelations = (0, _relations.relations)(_tables.planEstudios, ({ one })=>({
        curso: one(_tables.cursos, {
            fields: [
                _tables.planEstudios.cursoId
            ],
            references: [
                _tables.cursos.id
            ]
        }),
        grado: one(_tables.grados, {
            fields: [
                _tables.planEstudios.gradoId
            ],
            references: [
                _tables.grados.id
            ]
        })
    }));
const cursosRelations = (0, _relations.relations)(_tables.cursos, ({ many })=>({
        planEstudios: many(_tables.planEstudios),
        cursosSeccions: many(_tables.cursosSeccion)
    }));
const gradosRelations = (0, _relations.relations)(_tables.grados, ({ many })=>({
        planEstudios: many(_tables.planEstudios),
        secciones: many(_tables.secciones),
        comunicados: many(_tables.comunicados)
    }));
const docentesRelations = (0, _relations.relations)(_tables.docentes, ({ one, many })=>({
        persona: one(_tables.personas, {
            fields: [
                _tables.docentes.personaId
            ],
            references: [
                _tables.personas.id
            ]
        }),
        secciones: many(_tables.secciones),
        cursosSeccions: many(_tables.cursosSeccion),
        sesionesClases: many(_tables.sesionesClase),
        consolidadosDocentes: many(_tables.consolidadosDocente),
        materiales: many(_tables.materiales)
    }));
const estudiantesRelations = (0, _relations.relations)(_tables.estudiantes, ({ one, many })=>({
        persona: one(_tables.personas, {
            fields: [
                _tables.estudiantes.personaId
            ],
            references: [
                _tables.personas.id
            ]
        }),
        matriculas: many(_tables.matriculas),
        estudianteApoderados: many(_tables.estudianteApoderados)
    }));
const apoderadosRelations = (0, _relations.relations)(_tables.apoderados, ({ one, many })=>({
        persona: one(_tables.personas, {
            fields: [
                _tables.apoderados.personaId
            ],
            references: [
                _tables.personas.id
            ]
        }),
        estudianteApoderados: many(_tables.estudianteApoderados)
    }));
const credencialesRelations = (0, _relations.relations)(_tables.credenciales, ({ one, many })=>({
        persona: one(_tables.personas, {
            fields: [
                _tables.credenciales.personaId
            ],
            references: [
                _tables.personas.id
            ]
        }),
        marcaciones: many(_tables.marcaciones)
    }));
const seccionesRelations = (0, _relations.relations)(_tables.secciones, ({ one, many })=>({
        aniosAcademico: one(_tables.aniosAcademicos, {
            fields: [
                _tables.secciones.anioAcademicoId
            ],
            references: [
                _tables.aniosAcademicos.id
            ]
        }),
        grado: one(_tables.grados, {
            fields: [
                _tables.secciones.gradoId
            ],
            references: [
                _tables.grados.id
            ]
        }),
        docente: one(_tables.docentes, {
            fields: [
                _tables.secciones.tutorId
            ],
            references: [
                _tables.docentes.id
            ]
        }),
        cursosSeccions: many(_tables.cursosSeccion),
        horarios: many(_tables.horarios),
        matriculas: many(_tables.matriculas),
        comunicados: many(_tables.comunicados)
    }));
const cursosSeccionRelations = (0, _relations.relations)(_tables.cursosSeccion, ({ one, many })=>({
        curso: one(_tables.cursos, {
            fields: [
                _tables.cursosSeccion.cursoId
            ],
            references: [
                _tables.cursos.id
            ]
        }),
        docente: one(_tables.docentes, {
            fields: [
                _tables.cursosSeccion.docenteId
            ],
            references: [
                _tables.docentes.id
            ]
        }),
        seccione: one(_tables.secciones, {
            fields: [
                _tables.cursosSeccion.seccionId
            ],
            references: [
                _tables.secciones.id
            ]
        }),
        horarios: many(_tables.horarios),
        asistenciasEstudiantes: many(_tables.asistenciasEstudiante),
        unidadesAprendizajes: many(_tables.unidadesAprendizaje),
        tareas: many(_tables.tareas),
        publicacionesAulas: many(_tables.publicacionesAula),
        mensajesChats: many(_tables.mensajesChat),
        chatLecturas: many(_tables.chatLecturas)
    }));
const horariosRelations = (0, _relations.relations)(_tables.horarios, ({ one, many })=>({
        cursosSeccion: one(_tables.cursosSeccion, {
            fields: [
                _tables.horarios.cursoSeccionId
            ],
            references: [
                _tables.cursosSeccion.id
            ]
        }),
        seccione: one(_tables.secciones, {
            fields: [
                _tables.horarios.seccionId
            ],
            references: [
                _tables.secciones.id
            ]
        }),
        sesionesClases: many(_tables.sesionesClase)
    }));
const matriculasRelations = (0, _relations.relations)(_tables.matriculas, ({ one, many })=>({
        estudiante: one(_tables.estudiantes, {
            fields: [
                _tables.matriculas.estudianteId
            ],
            references: [
                _tables.estudiantes.id
            ]
        }),
        usuario: one(_tables.usuarios, {
            fields: [
                _tables.matriculas.registradoPorId
            ],
            references: [
                _tables.usuarios.id
            ]
        }),
        seccione: one(_tables.secciones, {
            fields: [
                _tables.matriculas.seccionId
            ],
            references: [
                _tables.secciones.id
            ]
        }),
        libretas: many(_tables.libretas),
        asistenciasEstudiantes: many(_tables.asistenciasEstudiante),
        incidenciasConductas: many(_tables.incidenciasConducta),
        observacionesEstudiantes: many(_tables.observacionesEstudiante),
        entregasTareas: many(_tables.entregasTarea),
        actividadAulas: many(_tables.actividadAula)
    }));
const libretasRelations = (0, _relations.relations)(_tables.libretas, ({ one, many })=>({
        matricula: one(_tables.matriculas, {
            fields: [
                _tables.libretas.matriculaId
            ],
            references: [
                _tables.matriculas.id
            ]
        }),
        periodosAcademico: one(_tables.periodosAcademicos, {
            fields: [
                _tables.libretas.periodoId
            ],
            references: [
                _tables.periodosAcademicos.id
            ]
        }),
        usuario: one(_tables.usuarios, {
            fields: [
                _tables.libretas.subidoPorId
            ],
            references: [
                _tables.usuarios.id
            ]
        }),
        archivos: many(_tables.libretaArchivos)
    }));
const libretaArchivosRelations = (0, _relations.relations)(_tables.libretaArchivos, ({ one })=>({
        libreta: one(_tables.libretas, {
            fields: [
                _tables.libretaArchivos.libretaId
            ],
            references: [
                _tables.libretas.id
            ]
        }),
        subidoPor: one(_tables.usuarios, {
            fields: [
                _tables.libretaArchivos.subidoPorId
            ],
            references: [
                _tables.usuarios.id
            ]
        })
    }));
const libretaAlcancesRelations = (0, _relations.relations)(_tables.libretaAlcances, ({ one })=>({
        rol: one(_tables.roles, {
            fields: [
                _tables.libretaAlcances.rolId
            ],
            references: [
                _tables.roles.id
            ]
        })
    }));
const asistenciasEstudianteRelations = (0, _relations.relations)(_tables.asistenciasEstudiante, ({ one })=>({
        cursosSeccion: one(_tables.cursosSeccion, {
            fields: [
                _tables.asistenciasEstudiante.cursoSeccionId
            ],
            references: [
                _tables.cursosSeccion.id
            ]
        }),
        matricula: one(_tables.matriculas, {
            fields: [
                _tables.asistenciasEstudiante.matriculaId
            ],
            references: [
                _tables.matriculas.id
            ]
        }),
        usuario: one(_tables.usuarios, {
            fields: [
                _tables.asistenciasEstudiante.registradoPorId
            ],
            references: [
                _tables.usuarios.id
            ]
        })
    }));
const marcacionesRelations = (0, _relations.relations)(_tables.marcaciones, ({ one })=>({
        credenciale: one(_tables.credenciales, {
            fields: [
                _tables.marcaciones.credencialId
            ],
            references: [
                _tables.credenciales.id
            ]
        }),
        usuario: one(_tables.usuarios, {
            fields: [
                _tables.marcaciones.justificadaPorId
            ],
            references: [
                _tables.usuarios.id
            ]
        }),
        persona: one(_tables.personas, {
            fields: [
                _tables.marcaciones.personaId
            ],
            references: [
                _tables.personas.id
            ]
        }),
        turno: one(_tables.turnos, {
            fields: [
                _tables.marcaciones.turnoId
            ],
            references: [
                _tables.turnos.id
            ]
        })
    }));
const turnosRelations = (0, _relations.relations)(_tables.turnos, ({ many })=>({
        marcaciones: many(_tables.marcaciones)
    }));
const sesionesClaseRelations = (0, _relations.relations)(_tables.sesionesClase, ({ one, many })=>({
        docente: one(_tables.docentes, {
            fields: [
                _tables.sesionesClase.docenteId
            ],
            references: [
                _tables.docentes.id
            ]
        }),
        horario: one(_tables.horarios, {
            fields: [
                _tables.sesionesClase.horarioId
            ],
            references: [
                _tables.horarios.id
            ]
        }),
        ausenciasSesions: many(_tables.ausenciasSesion),
        notificaciones: many(_tables.notificaciones),
        materiales: many(_tables.materiales),
        tareas: many(_tables.tareas)
    }));
const ausenciasSesionRelations = (0, _relations.relations)(_tables.ausenciasSesion, ({ one, many })=>({
        usuario: one(_tables.usuarios, {
            fields: [
                _tables.ausenciasSesion.registradoPorId
            ],
            references: [
                _tables.usuarios.id
            ]
        }),
        sesionesClase: one(_tables.sesionesClase, {
            fields: [
                _tables.ausenciasSesion.sesionClaseId
            ],
            references: [
                _tables.sesionesClase.id
            ]
        }),
        evidenciasAusencias: many(_tables.evidenciasAusencia)
    }));
const evidenciasAusenciaRelations = (0, _relations.relations)(_tables.evidenciasAusencia, ({ one })=>({
        ausenciasSesion: one(_tables.ausenciasSesion, {
            fields: [
                _tables.evidenciasAusencia.ausenciaId
            ],
            references: [
                _tables.ausenciasSesion.id
            ]
        })
    }));
const consolidadosDocenteRelations = (0, _relations.relations)(_tables.consolidadosDocente, ({ one, many })=>({
        docente: one(_tables.docentes, {
            fields: [
                _tables.consolidadosDocente.docenteId
            ],
            references: [
                _tables.docentes.id
            ]
        }),
        usuario: one(_tables.usuarios, {
            fields: [
                _tables.consolidadosDocente.generadoPorId
            ],
            references: [
                _tables.usuarios.id
            ]
        }),
        periodosAcademico: one(_tables.periodosAcademicos, {
            fields: [
                _tables.consolidadosDocente.periodoId
            ],
            references: [
                _tables.periodosAcademicos.id
            ]
        }),
        solicitudes: many(_tables.solicitudesRevisionConsolidado)
    }));
const solicitudesRevisionConsolidadoRelations = (0, _relations.relations)(_tables.solicitudesRevisionConsolidado, ({ one })=>({
        consolidado: one(_tables.consolidadosDocente, {
            fields: [
                _tables.solicitudesRevisionConsolidado.consolidadoId
            ],
            references: [
                _tables.consolidadosDocente.id
            ]
        }),
        docente: one(_tables.docentes, {
            fields: [
                _tables.solicitudesRevisionConsolidado.docenteId
            ],
            references: [
                _tables.docentes.id
            ]
        }),
        resueltoPor: one(_tables.usuarios, {
            fields: [
                _tables.solicitudesRevisionConsolidado.resueltoPorId
            ],
            references: [
                _tables.usuarios.id
            ]
        })
    }));
const incidenciasConductaRelations = (0, _relations.relations)(_tables.incidenciasConducta, ({ one })=>({
        matricula: one(_tables.matriculas, {
            fields: [
                _tables.incidenciasConducta.matriculaId
            ],
            references: [
                _tables.matriculas.id
            ]
        }),
        periodosAcademico: one(_tables.periodosAcademicos, {
            fields: [
                _tables.incidenciasConducta.periodoId
            ],
            references: [
                _tables.periodosAcademicos.id
            ]
        }),
        usuario: one(_tables.usuarios, {
            fields: [
                _tables.incidenciasConducta.registradoPorId
            ],
            references: [
                _tables.usuarios.id
            ]
        })
    }));
const observacionesEstudianteRelations = (0, _relations.relations)(_tables.observacionesEstudiante, ({ one })=>({
        matricula: one(_tables.matriculas, {
            fields: [
                _tables.observacionesEstudiante.matriculaId
            ],
            references: [
                _tables.matriculas.id
            ]
        }),
        usuario: one(_tables.usuarios, {
            fields: [
                _tables.observacionesEstudiante.registradoPorId
            ],
            references: [
                _tables.usuarios.id
            ]
        })
    }));
const comunicadosRelations = (0, _relations.relations)(_tables.comunicados, ({ one, many })=>({
        usuario: one(_tables.usuarios, {
            fields: [
                _tables.comunicados.autorId
            ],
            references: [
                _tables.usuarios.id
            ]
        }),
        grado: one(_tables.grados, {
            fields: [
                _tables.comunicados.gradoId
            ],
            references: [
                _tables.grados.id
            ]
        }),
        seccione: one(_tables.secciones, {
            fields: [
                _tables.comunicados.seccionId
            ],
            references: [
                _tables.secciones.id
            ]
        }),
        notificaciones: many(_tables.notificaciones)
    }));
const notificacionesRelations = (0, _relations.relations)(_tables.notificaciones, ({ one })=>({
        comunicado: one(_tables.comunicados, {
            fields: [
                _tables.notificaciones.comunicadoId
            ],
            references: [
                _tables.comunicados.id
            ]
        }),
        sesionesClase: one(_tables.sesionesClase, {
            fields: [
                _tables.notificaciones.sesionClaseId
            ],
            references: [
                _tables.sesionesClase.id
            ]
        }),
        usuario: one(_tables.usuarios, {
            fields: [
                _tables.notificaciones.usuarioId
            ],
            references: [
                _tables.usuarios.id
            ]
        })
    }));
const unidadesAprendizajeRelations = (0, _relations.relations)(_tables.unidadesAprendizaje, ({ one, many })=>({
        cursosSeccion: one(_tables.cursosSeccion, {
            fields: [
                _tables.unidadesAprendizaje.cursoSeccionId
            ],
            references: [
                _tables.cursosSeccion.id
            ]
        }),
        periodosAcademico: one(_tables.periodosAcademicos, {
            fields: [
                _tables.unidadesAprendizaje.periodoId
            ],
            references: [
                _tables.periodosAcademicos.id
            ]
        }),
        materiales: many(_tables.materiales),
        tareas: many(_tables.tareas)
    }));
const materialesRelations = (0, _relations.relations)(_tables.materiales, ({ one, many })=>({
        docente: one(_tables.docentes, {
            fields: [
                _tables.materiales.publicadoPorId
            ],
            references: [
                _tables.docentes.id
            ]
        }),
        sesionesClase: one(_tables.sesionesClase, {
            fields: [
                _tables.materiales.sesionClaseId
            ],
            references: [
                _tables.sesionesClase.id
            ]
        }),
        unidadesAprendizaje: one(_tables.unidadesAprendizaje, {
            fields: [
                _tables.materiales.unidadId
            ],
            references: [
                _tables.unidadesAprendizaje.id
            ]
        }),
        actividadAulas: many(_tables.actividadAula)
    }));
const tareasRelations = (0, _relations.relations)(_tables.tareas, ({ one, many })=>({
        cursosSeccion: one(_tables.cursosSeccion, {
            fields: [
                _tables.tareas.cursoSeccionId
            ],
            references: [
                _tables.cursosSeccion.id
            ]
        }),
        sesionesClase: one(_tables.sesionesClase, {
            fields: [
                _tables.tareas.sesionClaseId
            ],
            references: [
                _tables.sesionesClase.id
            ]
        }),
        unidadesAprendizaje: one(_tables.unidadesAprendizaje, {
            fields: [
                _tables.tareas.unidadId
            ],
            references: [
                _tables.unidadesAprendizaje.id
            ]
        }),
        preguntasTareas: many(_tables.preguntasTarea),
        entregasTareas: many(_tables.entregasTarea),
        actividadAulas: many(_tables.actividadAula)
    }));
const preguntasTareaRelations = (0, _relations.relations)(_tables.preguntasTarea, ({ one, many })=>({
        tarea: one(_tables.tareas, {
            fields: [
                _tables.preguntasTarea.tareaId
            ],
            references: [
                _tables.tareas.id
            ]
        }),
        opcionesPreguntas: many(_tables.opcionesPregunta)
    }));
const opcionesPreguntaRelations = (0, _relations.relations)(_tables.opcionesPregunta, ({ one })=>({
        preguntasTarea: one(_tables.preguntasTarea, {
            fields: [
                _tables.opcionesPregunta.preguntaId
            ],
            references: [
                _tables.preguntasTarea.id
            ]
        })
    }));
const entregasTareaRelations = (0, _relations.relations)(_tables.entregasTarea, ({ one })=>({
        usuario: one(_tables.usuarios, {
            fields: [
                _tables.entregasTarea.calificadaPorId
            ],
            references: [
                _tables.usuarios.id
            ]
        }),
        matricula: one(_tables.matriculas, {
            fields: [
                _tables.entregasTarea.matriculaId
            ],
            references: [
                _tables.matriculas.id
            ]
        }),
        tarea: one(_tables.tareas, {
            fields: [
                _tables.entregasTarea.tareaId
            ],
            references: [
                _tables.tareas.id
            ]
        })
    }));
const publicacionesAulaRelations = (0, _relations.relations)(_tables.publicacionesAula, ({ one, many })=>({
        usuario: one(_tables.usuarios, {
            fields: [
                _tables.publicacionesAula.autorId
            ],
            references: [
                _tables.usuarios.id
            ],
            relationName: "publicacionesAula_autorId_usuarios_id"
        }),
        ocultadoPor: one(_tables.usuarios, {
            fields: [
                _tables.publicacionesAula.ocultadoPorId
            ],
            references: [
                _tables.usuarios.id
            ],
            relationName: "publicacionesAula_ocultadoPorId_usuarios_id"
        }),
        cursosSeccion: one(_tables.cursosSeccion, {
            fields: [
                _tables.publicacionesAula.cursoSeccionId
            ],
            references: [
                _tables.cursosSeccion.id
            ]
        }),
        comentariosPublicacions: many(_tables.comentariosPublicacion)
    }));
const comentariosPublicacionRelations = (0, _relations.relations)(_tables.comentariosPublicacion, ({ one })=>({
        usuario: one(_tables.usuarios, {
            fields: [
                _tables.comentariosPublicacion.autorId
            ],
            references: [
                _tables.usuarios.id
            ],
            relationName: "comentariosPublicacion_autorId_usuarios_id"
        }),
        ocultadoPor: one(_tables.usuarios, {
            fields: [
                _tables.comentariosPublicacion.ocultadoPorId
            ],
            references: [
                _tables.usuarios.id
            ],
            relationName: "comentariosPublicacion_ocultadoPorId_usuarios_id"
        }),
        publicacionesAula: one(_tables.publicacionesAula, {
            fields: [
                _tables.comentariosPublicacion.publicacionId
            ],
            references: [
                _tables.publicacionesAula.id
            ]
        })
    }));
const mensajesChatRelations = (0, _relations.relations)(_tables.mensajesChat, ({ one })=>({
        cursosSeccion: one(_tables.cursosSeccion, {
            fields: [
                _tables.mensajesChat.cursoSeccionId
            ],
            references: [
                _tables.cursosSeccion.id
            ]
        }),
        usuario_emisorId: one(_tables.usuarios, {
            fields: [
                _tables.mensajesChat.emisorId
            ],
            references: [
                _tables.usuarios.id
            ],
            relationName: "mensajesChat_emisorId_usuarios_id"
        }),
        usuario_receptorId: one(_tables.usuarios, {
            fields: [
                _tables.mensajesChat.receptorId
            ],
            references: [
                _tables.usuarios.id
            ],
            relationName: "mensajesChat_receptorId_usuarios_id"
        }),
        usuario_ocultadoPorId: one(_tables.usuarios, {
            fields: [
                _tables.mensajesChat.ocultadoPorId
            ],
            references: [
                _tables.usuarios.id
            ],
            relationName: "mensajesChat_ocultadoPorId_usuarios_id"
        })
    }));
const chatLecturasRelations = (0, _relations.relations)(_tables.chatLecturas, ({ one })=>({
        cursosSeccion: one(_tables.cursosSeccion, {
            fields: [
                _tables.chatLecturas.cursoSeccionId
            ],
            references: [
                _tables.cursosSeccion.id
            ]
        }),
        usuario: one(_tables.usuarios, {
            fields: [
                _tables.chatLecturas.usuarioId
            ],
            references: [
                _tables.usuarios.id
            ]
        })
    }));
const actividadAulaRelations = (0, _relations.relations)(_tables.actividadAula, ({ one })=>({
        materiale: one(_tables.materiales, {
            fields: [
                _tables.actividadAula.materialId
            ],
            references: [
                _tables.materiales.id
            ]
        }),
        matricula: one(_tables.matriculas, {
            fields: [
                _tables.actividadAula.matriculaId
            ],
            references: [
                _tables.matriculas.id
            ]
        }),
        tarea: one(_tables.tareas, {
            fields: [
                _tables.actividadAula.tareaId
            ],
            references: [
                _tables.tareas.id
            ]
        })
    }));
const estudianteApoderadosRelations = (0, _relations.relations)(_tables.estudianteApoderados, ({ one })=>({
        apoderado: one(_tables.apoderados, {
            fields: [
                _tables.estudianteApoderados.apoderadoId
            ],
            references: [
                _tables.apoderados.id
            ]
        }),
        estudiante: one(_tables.estudiantes, {
            fields: [
                _tables.estudianteApoderados.estudianteId
            ],
            references: [
                _tables.estudiantes.id
            ]
        })
    }));
const variablesSistemaRelations = (0, _relations.relations)(_tables.variablesSistema, ({ one })=>({
        actualizadoPor: one(_tables.usuarios, {
            fields: [
                _tables.variablesSistema.actualizadoPorId
            ],
            references: [
                _tables.usuarios.id
            ]
        })
    }));

//# sourceMappingURL=relations.js.map