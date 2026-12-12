"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AniosAcademicosRepository", {
    enumerable: true,
    get: function() {
        return AniosAcademicosRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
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
let AniosAcademicosRepository = class AniosAcademicosRepository {
    async findAll() {
        const anios = await this.db.select().from(_schema.aniosAcademicos).orderBy((0, _drizzleorm.desc)(_schema.aniosAcademicos.anio));
        return this.conBimestres(anios);
    }
    async findById(id) {
        const [anio] = await this.db.select().from(_schema.aniosAcademicos).where((0, _drizzleorm.eq)(_schema.aniosAcademicos.id, id)).limit(1);
        if (!anio) return null;
        const [completo] = await this.conBimestres([
            anio
        ]);
        return completo;
    }
    async findByAnio(anio) {
        const [row] = await this.db.select().from(_schema.aniosAcademicos).where((0, _drizzleorm.eq)(_schema.aniosAcademicos.anio, anio)).limit(1);
        if (!row) return null;
        const [completo] = await this.conBimestres([
            row
        ]);
        return completo;
    }
    async findEnCurso() {
        return this.findPorEstado("en_curso");
    }
    async findReabierto() {
        return this.findPorEstado("reabierto");
    }
    async create(data) {
        return this.db.transaction(async (tx)=>{
            const [anio] = await tx.insert(_schema.aniosAcademicos).values({
                anio: data.anio,
                nombre: data.nombre,
                fechaInicio: data.fechaInicio,
                fechaFin: data.fechaFin,
                estado: "planificado"
            }).returning();
            if (data.bimestres.length > 0) {
                await tx.insert(_schema.periodosAcademicos).values(data.bimestres.map((bimestre)=>({
                        anioAcademicoId: anio.id,
                        numero: bimestre.numero,
                        nombre: bimestre.nombre,
                        tipo: "bimestre",
                        fechaInicio: bimestre.fechaInicio,
                        fechaFin: bimestre.fechaFin,
                        estado: "planificado"
                    })));
            }
            const periodos = await tx.select().from(_schema.periodosAcademicos).where((0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, anio.id)).orderBy((0, _drizzleorm.asc)(_schema.periodosAcademicos.numero));
            return this.mapAnio(anio, periodos);
        });
    }
    async update(id, data) {
        const [anio] = await this.db.update(_schema.aniosAcademicos).set({
            ...data.nombre !== undefined ? {
                nombre: data.nombre
            } : {},
            ...data.fechaInicio !== undefined ? {
                fechaInicio: data.fechaInicio
            } : {},
            ...data.fechaFin !== undefined ? {
                fechaFin: data.fechaFin
            } : {},
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.aniosAcademicos.id, id)).returning();
        const [completo] = await this.conBimestres([
            anio
        ]);
        return completo;
    }
    async guardarBimestres(anioId, bimestres) {
        await this.db.transaction(async (tx)=>{
            const actuales = await tx.select().from(_schema.periodosAcademicos).where((0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, anioId));
            const porNumero = new Map(actuales.map((row)=>[
                    row.numero,
                    row
                ]));
            for (const bimestre of bimestres){
                const existente = porNumero.get(bimestre.numero);
                if (existente) {
                    await tx.update(_schema.periodosAcademicos).set({
                        nombre: bimestre.nombre,
                        tipo: "bimestre",
                        fechaInicio: bimestre.fechaInicio,
                        fechaFin: bimestre.fechaFin,
                        actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
                    }).where((0, _drizzleorm.eq)(_schema.periodosAcademicos.id, existente.id));
                } else {
                    await tx.insert(_schema.periodosAcademicos).values({
                        anioAcademicoId: anioId,
                        numero: bimestre.numero,
                        nombre: bimestre.nombre,
                        tipo: "bimestre",
                        fechaInicio: bimestre.fechaInicio,
                        fechaFin: bimestre.fechaFin,
                        estado: "planificado"
                    });
                }
            }
        });
        const anio = await this.findById(anioId);
        if (!anio) {
            throw new Error("El año escolar no existe después de guardar los bimestres.");
        }
        return anio;
    }
    async cambiarEstadoAnio(id, estado, reapertura) {
        const [anio] = await this.db.update(_schema.aniosAcademicos).set({
            estado,
            ...reapertura ? {
                motivoReapertura: reapertura.motivo,
                reabiertoHasta: reapertura.hasta
            } : {},
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.aniosAcademicos.id, id)).returning();
        const [completo] = await this.conBimestres([
            anio
        ]);
        return completo;
    }
    /**
   * Cierra el año, culmina sus matrículas activas y retira las autorizaciones de bimestre vigentes
   * en una sola transacción: si algo falla, el año no queda cerrado a medias.
   */ async cerrarAnioConCierreCompleto(id, motivo, usuarioId) {
        return this.db.transaction(async (tx)=>{
            const [anio] = await tx.update(_schema.aniosAcademicos).set({
                estado: "cerrado",
                motivoReapertura: motivo,
                reabiertoHasta: null,
                actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
            }).where((0, _drizzleorm.eq)(_schema.aniosAcademicos.id, id)).returning();
            const culminadas = await tx.update(_schema.matriculas).set({
                estado: "culminado",
                actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
            }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, id), (0, _drizzleorm.eq)(_schema.matriculas.estado, "matriculado"))).returning({
                id: _schema.matriculas.id
            });
            const periodosDelAnio = tx.select({
                id: _schema.periodosAcademicos.id
            }).from(_schema.periodosAcademicos).where((0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, id));
            const revocadas = await tx.update(_schema.autorizacionesBimestre).set({
                revocadaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
                revocadaPorId: usuarioId
            }).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.autorizacionesBimestre.periodoId, periodosDelAnio), (0, _drizzleorm.isNull)(_schema.autorizacionesBimestre.revocadaEn), (0, _drizzleorm.sql)`${_schema.autorizacionesBimestre.vigenteHasta} >= (now() AT TIME ZONE 'America/Lima')::date`)).returning({
                id: _schema.autorizacionesBimestre.id
            });
            const periodos = await tx.select().from(_schema.periodosAcademicos).where((0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, id)).orderBy((0, _drizzleorm.asc)(_schema.periodosAcademicos.numero));
            return {
                anio: this.mapAnio(anio, periodos),
                matriculasCulminadas: culminadas.length,
                autorizacionesRetiradas: revocadas.length
            };
        });
    }
    async culminarMatriculasDelAnio(anioAcademicoId) {
        const actualizadas = await this.db.update(_schema.matriculas).set({
            estado: "culminado",
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.eq)(_schema.matriculas.estado, "matriculado"))).returning({
            id: _schema.matriculas.id
        });
        return actualizadas.length;
    }
    async findBimestre(anioId, bimestreId) {
        const [row] = await this.db.select().from(_schema.periodosAcademicos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.periodosAcademicos.id, bimestreId), (0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, anioId))).limit(1);
        return row ? this.mapBimestre(row) : null;
    }
    async cambiarEstadoBimestre(id, estado) {
        const [row] = await this.db.update(_schema.periodosAcademicos).set({
            estado,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.periodosAcademicos.id, id)).returning();
        return this.mapBimestre(row);
    }
    async hayOtroBimestreEnCurso(anioId, exceptoId) {
        const condiciones = [
            (0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, anioId),
            (0, _drizzleorm.eq)(_schema.periodosAcademicos.estado, "en_curso")
        ];
        if (exceptoId) {
            condiciones.push((0, _drizzleorm.ne)(_schema.periodosAcademicos.id, exceptoId));
        }
        const [row] = await this.db.select({
            id: _schema.periodosAcademicos.id
        }).from(_schema.periodosAcademicos).where((0, _drizzleorm.and)(...condiciones)).limit(1);
        return Boolean(row);
    }
    async bimestreCerradoEn(fecha) {
        const [row] = await this.db.select({
            id: _schema.periodosAcademicos.id
        }).from(_schema.periodosAcademicos).where((0, _drizzleorm.and)(_cierrebimestresql.bimestreBloqueadoSql, (0, _drizzleorm.sql)`${_schema.periodosAcademicos.fechaInicio} <= ${fecha}`, (0, _drizzleorm.sql)`${_schema.periodosAcademicos.fechaFin} >= ${fecha}`)).limit(1);
        return Boolean(row);
    }
    async cerrarReaperturasVencidas(hoy) {
        const vencidos = await this.db.select().from(_schema.aniosAcademicos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.aniosAcademicos.estado, "reabierto"), (0, _drizzleorm.sql)`(${_schema.aniosAcademicos.reabiertoHasta})::date < ${hoy}::date`));
        if (vencidos.length === 0) return [];
        await this.db.update(_schema.aniosAcademicos).set({
            estado: "cerrado",
            reabiertoHasta: null,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.inArray)(_schema.aniosAcademicos.id, vencidos.map((row)=>row.id)));
        return this.conBimestres(vencidos.map((row)=>({
                ...row,
                estado: "cerrado",
                reabiertoHasta: null
            })));
    }
    async findDocentesUsuariosConCarga(anioAcademicoId) {
        const filas = await this.db.selectDistinct({
            usuarioId: _schema.usuarios.id
        }).from(_schema.cursosSeccion).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.cursosSeccion.seccionId)).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.cursosSeccion.docenteId)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.docentes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.eq)(_schema.secciones.estado, "activa"), (0, _drizzleorm.eq)(_schema.usuarios.estado, "activo")));
        return filas.map((f)=>f.usuarioId);
    }
    async findDirectivosUsuarios() {
        const filas = await this.db.selectDistinct({
            usuarioId: _schema.usuarios.id
        }).from(_schema.usuarios).innerJoin(_schema.usuarioRoles, (0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, _schema.usuarios.id)).innerJoin(_schema.roles, (0, _drizzleorm.eq)(_schema.roles.id, _schema.usuarioRoles.rolId)).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.roles.nombre, [
            "Director",
            "Subdirector",
            "Administrador"
        ]), (0, _drizzleorm.eq)(_schema.usuarios.estado, "activo"), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true)));
        return filas.map((f)=>f.usuarioId);
    }
    async findPorEstado(estado) {
        const [row] = await this.db.select().from(_schema.aniosAcademicos).where((0, _drizzleorm.eq)(_schema.aniosAcademicos.estado, estado)).limit(1);
        if (!row) return null;
        const [completo] = await this.conBimestres([
            row
        ]);
        return completo;
    }
    async conBimestres(anios) {
        if (anios.length === 0) return [];
        const periodos = await this.db.select().from(_schema.periodosAcademicos).where((0, _drizzleorm.inArray)(_schema.periodosAcademicos.anioAcademicoId, anios.map((anio)=>anio.id))).orderBy((0, _drizzleorm.asc)(_schema.periodosAcademicos.numero));
        const porAnio = new Map();
        for (const periodo of periodos){
            const lista = porAnio.get(periodo.anioAcademicoId) ?? [];
            lista.push(periodo);
            porAnio.set(periodo.anioAcademicoId, lista);
        }
        return anios.map((anio)=>this.mapAnio(anio, porAnio.get(anio.id) ?? []));
    }
    mapAnio(anio, periodos) {
        return {
            id: anio.id,
            anio: anio.anio,
            nombre: anio.nombre,
            fechaInicio: anio.fechaInicio,
            fechaFin: anio.fechaFin,
            estado: anio.estado,
            reabiertoHasta: anio.reabiertoHasta,
            motivoReapertura: anio.motivoReapertura,
            bimestres: periodos.map((periodo)=>this.mapBimestre(periodo))
        };
    }
    mapBimestre(periodo) {
        return {
            id: periodo.id,
            anioAcademicoId: periodo.anioAcademicoId,
            numero: periodo.numero,
            nombre: periodo.nombre,
            fechaInicio: periodo.fechaInicio,
            fechaFin: periodo.fechaFin,
            estado: periodo.estado
        };
    }
    constructor(db){
        this.db = db;
    }
};
AniosAcademicosRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], AniosAcademicosRepository);

//# sourceMappingURL=anios.repository.js.map