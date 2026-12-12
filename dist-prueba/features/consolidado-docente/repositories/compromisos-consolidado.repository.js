"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CompromisosConsolidadoRepository", {
    enumerable: true,
    get: function() {
        return CompromisosConsolidadoRepository;
    }
});
const _nodecrypto = require("node:crypto");
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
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
const campos = {
    id: _schema.compromisosConsolidado.id,
    compromisoId: _schema.compromisosConsolidado.compromisoId,
    consolidadoId: _schema.compromisosConsolidado.consolidadoId,
    consolidadoVersion: _schema.consolidadosDocente.version,
    docenteId: _schema.compromisosConsolidado.docenteId,
    docenteNombre: (0, _drizzleorm.sql)`concat_ws(' ', ${_schema.personas.nombres}, ${_schema.personas.apellidoPaterno}, ${_schema.personas.apellidoMaterno})`,
    docenteApellido: _schema.personas.apellidoPaterno,
    periodoId: _schema.consolidadosDocente.periodoId,
    version: _schema.compromisosConsolidado.version,
    vigente: _schema.compromisosConsolidado.vigente,
    descripcion: _schema.compromisosConsolidado.descripcion,
    fechaRevision: (0, _drizzleorm.sql)`${_schema.compromisosConsolidado.fechaRevision}::text`,
    estado: (0, _drizzleorm.sql)`${_schema.compromisosConsolidado.estado}`,
    observacionCierre: _schema.compromisosConsolidado.observacionCierre,
    cerradoEn: (0, _drizzleorm.sql)`${_schema.compromisosConsolidado.cerradoEn}::text`,
    enteradoEn: (0, _drizzleorm.sql)`${_schema.compromisosConsolidado.enteradoEn}::text`,
    anulado: _schema.compromisosConsolidado.anulado,
    motivoAnulacion: _schema.compromisosConsolidado.motivoAnulacion,
    anuladoEn: (0, _drizzleorm.sql)`${_schema.compromisosConsolidado.anuladoEn}::text`,
    creadoPorId: _schema.compromisosConsolidado.creadoPorId,
    creadoEn: (0, _drizzleorm.sql)`${_schema.compromisosConsolidado.creadoEn}::text`
};
let CompromisosConsolidadoRepository = class CompromisosConsolidadoRepository {
    consulta() {
        return this.db.select(campos).from(_schema.compromisosConsolidado).innerJoin(_schema.consolidadosDocente, (0, _drizzleorm.eq)(_schema.consolidadosDocente.id, _schema.compromisosConsolidado.consolidadoId)).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.compromisosConsolidado.docenteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId));
    }
    async crear(datos) {
        const id = (0, _nodecrypto.randomUUID)();
        await this.db.insert(_schema.compromisosConsolidado).values({
            id,
            compromisoId: id,
            consolidadoId: datos.consolidadoId,
            docenteId: datos.docenteId,
            descripcion: datos.descripcion,
            fechaRevision: datos.fechaRevision,
            creadoPorId: datos.creadoPorId
        });
        return await this.obtenerPorFila(id);
    }
    async obtenerPorFila(id) {
        const [fila] = await this.consulta().where((0, _drizzleorm.eq)(_schema.compromisosConsolidado.id, id)).limit(1);
        return fila ?? null;
    }
    /** Versión vigente de un compromiso. */ async obtenerVigente(compromisoId) {
        const [fila] = await this.consulta().where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.compromisosConsolidado.compromisoId, compromisoId), (0, _drizzleorm.eq)(_schema.compromisosConsolidado.vigente, true))).limit(1);
        return fila ?? null;
    }
    async historial(compromisoId) {
        return await this.consulta().where((0, _drizzleorm.eq)(_schema.compromisosConsolidado.compromisoId, compromisoId)).orderBy((0, _drizzleorm.desc)(_schema.compromisosConsolidado.version));
    }
    /** Compromisos vigentes del docente en el bimestre del consolidado (incluye anulados y cerrados). */ async listarVigentesDelConsolidado(docenteId, periodoId) {
        return await this.consulta().where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.compromisosConsolidado.docenteId, docenteId), (0, _drizzleorm.eq)(_schema.consolidadosDocente.periodoId, periodoId), (0, _drizzleorm.eq)(_schema.compromisosConsolidado.vigente, true))).orderBy((0, _drizzleorm.asc)(_schema.compromisosConsolidado.fechaRevision), (0, _drizzleorm.asc)(_schema.compromisosConsolidado.creadoEn));
    }
    async cerrar(id, resultado, observacion, usuarioId) {
        await this.db.update(_schema.compromisosConsolidado).set({
            estado: resultado,
            observacionCierre: observacion,
            cerradoPorId: usuarioId,
            cerradoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.compromisosConsolidado.id, id));
    }
    async anular(id, motivo, usuarioId) {
        await this.db.update(_schema.compromisosConsolidado).set({
            anulado: true,
            motivoAnulacion: motivo,
            anuladoPorId: usuarioId,
            anuladoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.compromisosConsolidado.id, id));
    }
    /** Guarda la primera fecha y hora del acuse; un segundo «enterado» no la cambia. */ async marcarEnterado(id) {
        await this.db.update(_schema.compromisosConsolidado).set({
            enteradoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.compromisosConsolidado.id, id), (0, _drizzleorm.isNull)(_schema.compromisosConsolidado.enteradoEn)));
    }
    /** Crea la versión nueva y deja la anterior con vigencia 0. El acuse del docente empieza de nuevo. */ async reprogramar(vigente, cambios, usuarioId) {
        return await this.db.transaction(async (tx)=>{
            await tx.update(_schema.compromisosConsolidado).set({
                vigente: false
            }).where((0, _drizzleorm.eq)(_schema.compromisosConsolidado.id, vigente.id));
            const [nueva] = await tx.insert(_schema.compromisosConsolidado).values({
                compromisoId: vigente.compromisoId,
                consolidadoId: vigente.consolidadoId,
                docenteId: vigente.docenteId,
                version: vigente.version + 1,
                descripcion: cambios.descripcion,
                fechaRevision: cambios.fechaRevision,
                creadoPorId: usuarioId
            }).returning({
                id: _schema.compromisosConsolidado.id
            });
            return nueva.id;
        });
    }
    /** Compromisos pendientes cuya fecha de revisión es la indicada. */ async pendientesDeRevisarEl(fecha) {
        return await this.consulta().where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.compromisosConsolidado.vigente, true), (0, _drizzleorm.eq)(_schema.compromisosConsolidado.anulado, false), (0, _drizzleorm.eq)(_schema.compromisosConsolidado.estado, "pendiente"), (0, _drizzleorm.sql)`${_schema.compromisosConsolidado.fechaRevision} = ${fecha}`));
    }
    async usuarioDeDocente(docenteId) {
        const [fila] = await this.db.select({
            id: _schema.usuarios.id
        }).from(_schema.docentes).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.docentes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.docentes.id, docenteId), (0, _drizzleorm.eq)(_schema.usuarios.estado, "activo"))).limit(1);
        return fila?.id ?? null;
    }
    async usuarioActivo(usuarioId) {
        const [fila] = await this.db.select({
            id: _schema.usuarios.id
        }).from(_schema.usuarios).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarios.id, usuarioId), (0, _drizzleorm.eq)(_schema.usuarios.estado, "activo"), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn))).limit(1);
        return Boolean(fila);
    }
    async usuariosConRol(nombresRol) {
        const filas = await this.db.selectDistinct({
            id: _schema.usuarios.id
        }).from(_schema.usuarios).innerJoin(_schema.usuarioRoles, (0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, _schema.usuarios.id)).innerJoin(_schema.roles, (0, _drizzleorm.eq)(_schema.roles.id, _schema.usuarioRoles.rolId)).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.roles.nombre, [
            ...nombresRol
        ]), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn), (0, _drizzleorm.eq)(_schema.usuarios.estado, "activo")));
        return filas.map((f)=>f.id);
    }
    /** true si la alerta no estaba registrada (se debe enviar); false si ya se había enviado. */ async registrarAlertaEnviada(clave) {
        const filas = await this.db.insert(_schema.alertasSesionEnviadas).values({
            clave
        }).onConflictDoNothing().returning({
            clave: _schema.alertasSesionEnviadas.clave
        });
        return filas.length === 1;
    }
    constructor(db){
        this.db = db;
    }
};
CompromisosConsolidadoRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], CompromisosConsolidadoRepository);

//# sourceMappingURL=compromisos-consolidado.repository.js.map