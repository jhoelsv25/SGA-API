"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ObservacionesBaseRepository", {
    enumerable: true,
    get: function() {
        return ObservacionesBaseRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _observacionessharedhelper = require("./observaciones-shared.helper");
const _cierrebimestresql = require("../../cierre-bimestre/cierre-bimestre.sql");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let ObservacionesBaseRepository = class ObservacionesBaseRepository {
    async obtener(id) {
        const [fila] = await (0, _observacionessharedhelper.consultaBaseObservaciones)(this.db).where((0, _drizzleorm.eq)(_schema.observacionesAula.id, id)).limit(1);
        return fila ?? null;
    }
    async listar(filtros) {
        const condiciones = [];
        if (filtros.docenteId) condiciones.push((0, _drizzleorm.eq)(_schema.observacionesAula.docenteId, filtros.docenteId));
        if (filtros.estado) condiciones.push((0, _drizzleorm.eq)(_schema.observacionesAula.estado, filtros.estado));
        if (filtros.periodoId) condiciones.push((0, _drizzleorm.eq)(_schema.observacionesAula.periodoId, filtros.periodoId));
        if (filtros.anioAcademicoId) {
            condiciones.push((0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, filtros.anioAcademicoId));
        }
        if (filtros.desde) condiciones.push((0, _drizzleorm.sql)`${_schema.observacionesAula.fecha} >= ${filtros.desde}::date`);
        if (filtros.hasta) condiciones.push((0, _drizzleorm.sql)`${_schema.observacionesAula.fecha} <= ${filtros.hasta}::date`);
        return await (0, _observacionessharedhelper.consultaBaseObservaciones)(this.db).where(condiciones.length ? (0, _drizzleorm.and)(...condiciones) : undefined).orderBy((0, _drizzleorm.desc)(_schema.observacionesAula.fecha), (0, _drizzleorm.asc)(_schema.observacionesAula.horaInicioProgramada));
    }
    /** Observaciones del docente visibles para él: solo las retroalimentadas y las programadas. */ async listarDelDocente(docenteId) {
        return await (0, _observacionessharedhelper.consultaBaseObservaciones)(this.db).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.observacionesAula.docenteId, docenteId), (0, _drizzleorm.inArray)(_schema.observacionesAula.estado, [
            "programada",
            "retroalimentada"
        ]))).orderBy((0, _drizzleorm.desc)(_schema.observacionesAula.fecha));
    }
    async crear(datos) {
        const [fila] = await this.db.insert(_schema.observacionesAula).values({
            docenteId: datos.docenteId,
            cursoSeccionId: datos.cursoSeccionId,
            horarioId: datos.horarioId,
            sesionClaseId: datos.sesionClaseId,
            periodoId: datos.periodoId,
            observadorUsuarioId: datos.observadorUsuarioId,
            instrumentoId: datos.instrumentoId,
            observacionAnteriorId: datos.observacionAnteriorId,
            fecha: datos.fecha,
            horaInicioProgramada: datos.horaInicio,
            horaFinProgramada: datos.horaFin,
            creadoPorId: datos.creadoPorId,
            avisadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).returning({
            id: _schema.observacionesAula.id
        });
        return fila.id;
    }
    async actualizar(id, cambios) {
        await this.db.update(_schema.observacionesAula).set({
            ...cambios,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.observacionesAula.id, id));
    }
    async cerrarNotas(id, horaFin, minutos) {
        await this.actualizar(id, {
            estado: "notas_cerradas",
            horaFinReal: horaFin,
            minutosTotales: minutos,
            notasCerradasEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        });
    }
    async obtenerDocente(docenteId) {
        const [fila] = await this.db.select({
            id: _schema.docentes.id,
            personaId: _schema.docentes.personaId
        }).from(_schema.docentes).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.docentes.id, docenteId), (0, _drizzleorm.isNull)(_schema.docentes.eliminadoEn))).limit(1);
        return fila ?? null;
    }
    async obtenerDocenteDePersona(personaId) {
        const [fila] = await this.db.select({
            id: _schema.docentes.id
        }).from(_schema.docentes).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.docentes.personaId, personaId), (0, _drizzleorm.isNull)(_schema.docentes.eliminadoEn))).limit(1);
        return fila ?? null;
    }
    async obtenerCursoSeccion(id) {
        const [fila] = await this.db.select({
            id: _schema.cursosSeccion.id,
            docenteId: _schema.cursosSeccion.docenteId
        }).from(_schema.cursosSeccion).where((0, _drizzleorm.eq)(_schema.cursosSeccion.id, id)).limit(1);
        return fila ?? null;
    }
    async bloquesDelCurso(cursoSeccionId, diaSemana) {
        return await this.db.select({
            id: _schema.horarios.id,
            horaInicio: (0, _observacionessharedhelper.textoSql)(_schema.horarios.horaInicio),
            horaFin: (0, _observacionessharedhelper.textoSql)(_schema.horarios.horaFin)
        }).from(_schema.horarios).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.horarios.cursoSeccionId, cursoSeccionId), (0, _drizzleorm.eq)(_schema.horarios.diaSemana, diaSemana), (0, _drizzleorm.eq)(_schema.horarios.tipoBloque, "clase"))).orderBy((0, _drizzleorm.asc)(_schema.horarios.horaInicio));
    }
    async periodoDeFecha(fecha) {
        const [fila] = await this.db.select({
            id: _schema.periodosAcademicos.id,
            estado: _cierrebimestresql.estadoParaModificarSql,
            anioAcademicoId: _schema.periodosAcademicos.anioAcademicoId,
            nombre: _schema.periodosAcademicos.nombre
        }).from(_schema.periodosAcademicos).where((0, _drizzleorm.and)((0, _drizzleorm.sql)`${_schema.periodosAcademicos.fechaInicio} <= ${fecha}::date`, (0, _drizzleorm.sql)`${_schema.periodosAcademicos.fechaFin} >= ${fecha}::date`)).limit(1);
        return fila ?? null;
    }
    async sesionDeHorario(horarioId, fecha) {
        const [fila] = await this.db.select({
            id: _schema.sesionesClase.id
        }).from(_schema.sesionesClase).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.horarioId, horarioId), (0, _drizzleorm.eq)(_schema.sesionesClase.fecha, fecha))).limit(1);
        return fila?.id ?? null;
    }
    async anioEnCurso() {
        const [fila] = await this.db.select({
            id: _schema.aniosAcademicos.id
        }).from(_schema.aniosAcademicos).where((0, _drizzleorm.inArray)(_schema.aniosAcademicos.estado, [
            "en_curso",
            "reabierto"
        ])).orderBy((0, _drizzleorm.desc)(_schema.aniosAcademicos.anio)).limit(1);
        return fila?.id ?? null;
    }
    async valoresVariables(codigos) {
        const filas = await this.db.select({
            codigo: _schema.variablesSistema.codigo,
            valor: _schema.variablesSistema.valor
        }).from(_schema.variablesSistema).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.variablesSistema.codigo, [
            ...codigos
        ]), (0, _drizzleorm.eq)(_schema.variablesSistema.vigente, true)));
        return new Map(filas.map((f)=>[
                f.codigo,
                f.valor
            ]));
    }
    async usuarioDeDocente(docenteId) {
        const [fila] = await this.db.select({
            id: _schema.usuarios.id
        }).from(_schema.docentes).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.docentes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.docentes.id, docenteId), (0, _drizzleorm.eq)(_schema.usuarios.estado, "activo"))).limit(1);
        return fila?.id ?? null;
    }
    async obtenerUsuario(usuarioId) {
        const [fila] = await this.db.select({
            id: _schema.usuarios.id,
            personaId: _schema.usuarios.personaId,
            estado: _schema.usuarios.estado
        }).from(_schema.usuarios).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarios.id, usuarioId), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn))).limit(1);
        return fila ?? null;
    }
    async usuarioTieneOpcion(usuarioId, ruta) {
        const [fila] = await this.db.select({
            id: _schema.usuarioRoles.id
        }).from(_schema.usuarioRoles).innerJoin(_schema.roles, (0, _drizzleorm.eq)(_schema.roles.id, _schema.usuarioRoles.rolId)).leftJoin(_schema.rolMenus, (0, _drizzleorm.eq)(_schema.rolMenus.rolId, _schema.roles.id)).leftJoin(_schema.menus, (0, _drizzleorm.eq)(_schema.menus.id, _schema.rolMenus.menuId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, usuarioId), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true), (0, _drizzleorm.sql)`(${_schema.roles.nombre} = 'Administrador' OR ${_schema.menus.ruta} = ${ruta})`)).limit(1);
        return Boolean(fila);
    }
    async usuariosConOpcion(ruta) {
        const filas = await this.db.selectDistinct({
            id: _schema.usuarios.id
        }).from(_schema.usuarios).innerJoin(_schema.usuarioRoles, (0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, _schema.usuarios.id)).innerJoin(_schema.rolMenus, (0, _drizzleorm.eq)(_schema.rolMenus.rolId, _schema.usuarioRoles.rolId)).innerJoin(_schema.menus, (0, _drizzleorm.eq)(_schema.menus.id, _schema.rolMenus.menuId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.menus.ruta, ruta), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true), (0, _drizzleorm.eq)(_schema.usuarios.estado, "activo"), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn)));
        return filas.map((f)=>f.id);
    }
    async usuarioActivo(usuarioId) {
        const u = await this.obtenerUsuario(usuarioId);
        return Boolean(u && u.estado === "activo");
    }
    async registrarAlertaEnviada(clave) {
        const filas = await this.db.insert(_schema.alertasSesionEnviadas).values({
            clave
        }).onConflictDoNothing().returning({
            clave: _schema.alertasSesionEnviadas.clave
        });
        return filas.length === 1;
    }
    async observacionesDelObservador(observadorUsuarioId, fecha, excluirId) {
        const condiciones = [
            (0, _drizzleorm.eq)(_schema.observacionesAula.observadorUsuarioId, observadorUsuarioId),
            (0, _drizzleorm.eq)(_schema.observacionesAula.fecha, fecha),
            (0, _drizzleorm.ne)(_schema.observacionesAula.estado, "cancelada")
        ];
        if (excluirId) condiciones.push((0, _drizzleorm.ne)(_schema.observacionesAula.id, excluirId));
        return await this.db.select({
            id: _schema.observacionesAula.id,
            horaInicio: (0, _observacionessharedhelper.textoSql)(_schema.observacionesAula.horaInicioProgramada),
            horaFin: (0, _observacionessharedhelper.textoSql)(_schema.observacionesAula.horaFinProgramada)
        }).from(_schema.observacionesAula).where((0, _drizzleorm.and)(...condiciones));
    }
    async registrarCambio(datos) {
        await this.db.insert(_schema.observacionesAulaCambios).values({
            observacionId: datos.observacionId,
            tipo: datos.tipo,
            fechaAnterior: datos.fechaAnterior,
            horaAnterior: datos.horaAnterior,
            fechaNueva: datos.fechaNueva ?? null,
            horaNueva: datos.horaNueva ?? null,
            motivo: datos.motivo,
            usuarioId: datos.usuarioId
        });
    }
    async cambios(observacionId) {
        return await this.db.select({
            id: _schema.observacionesAulaCambios.id,
            tipo: (0, _drizzleorm.sql)`${_schema.observacionesAulaCambios.tipo}`,
            fechaAnterior: (0, _observacionessharedhelper.textoNuloSql)(_schema.observacionesAulaCambios.fechaAnterior),
            horaAnterior: (0, _observacionessharedhelper.textoNuloSql)(_schema.observacionesAulaCambios.horaAnterior),
            fechaNueva: (0, _observacionessharedhelper.textoNuloSql)(_schema.observacionesAulaCambios.fechaNueva),
            horaNueva: (0, _observacionessharedhelper.textoNuloSql)(_schema.observacionesAulaCambios.horaNueva),
            motivo: _schema.observacionesAulaCambios.motivo,
            usuarioId: _schema.observacionesAulaCambios.usuarioId,
            creadoEn: (0, _observacionessharedhelper.textoSql)(_schema.observacionesAulaCambios.creadoEn)
        }).from(_schema.observacionesAulaCambios).where((0, _drizzleorm.eq)(_schema.observacionesAulaCambios.observacionId, observacionId)).orderBy((0, _drizzleorm.asc)(_schema.observacionesAulaCambios.creadoEn));
    }
    constructor(db){
        this.db = db;
    }
};
ObservacionesBaseRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], ObservacionesBaseRepository);

//# sourceMappingURL=observaciones-base.repository.js.map