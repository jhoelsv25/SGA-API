"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UsuariosBiometricoRepository", {
    enumerable: true,
    get: function() {
        return UsuariosBiometricoRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _clavesmarcadorepository = require("../../credenciales/repositories/claves-marcado.repository");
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
const LOTE = 1000;
const nombreCompletoSql = (0, _drizzleorm.sql)`TRIM(${_schema.personas.apellidoPaterno} || ' ' || COALESCE(${_schema.personas.apellidoMaterno}, '') || ', ' || ${_schema.personas.nombres})`;
/** «Docente» si tiene ficha de docente; «administrativo» si es personal sin ella; «otro» si no es personal. */ const tipoPersonaSql = (0, _drizzleorm.sql)`CASE
  WHEN EXISTS (SELECT 1 FROM docentes d WHERE d.persona_id = ${_schema.personas.id}) THEN 'docente'
  WHEN ${_clavesmarcadorepository.esPersonal} THEN 'administrativo'
  ELSE 'otro' END`;
const patron = (texto)=>`%${texto.replace(/[\\%_]/g, "\\$&")}%`;
let UsuariosBiometricoRepository = class UsuariosBiometricoRepository {
    /**
   * Guarda la foto completa de un reloj en una transacción: actualiza o agrega a los que vinieron y marca
   * `en_reloj = false` a los que ya no vinieron (nunca borra). `now()` es el mismo en toda la transacción, así que
   * «no vino» equivale a `visto_en < now()`. Idempotente.
   */ async guardarFoto(relojSerie, usuarios) {
        return this.db.transaction(async (tx)=>{
            const existentes = new Set((await tx.select({
                codigo: _schema.usuariosBiometrico.codigoUsuario
            }).from(_schema.usuariosBiometrico).where((0, _drizzleorm.eq)(_schema.usuariosBiometrico.relojSerie, relojSerie))).map((f)=>f.codigo));
            const nuevos = usuarios.filter((u)=>!existentes.has(u.codigo)).length;
            for(let i = 0; i < usuarios.length; i += LOTE){
                await tx.insert(_schema.usuariosBiometrico).values(usuarios.slice(i, i + LOTE).map((u)=>({
                        relojSerie,
                        codigoUsuario: u.codigo,
                        nombre: u.nombre,
                        privilegio: u.privilegio,
                        habilitado: u.habilitado
                    }))).onConflictDoUpdate({
                    target: [
                        _schema.usuariosBiometrico.relojSerie,
                        _schema.usuariosBiometrico.codigoUsuario
                    ],
                    set: {
                        nombre: (0, _drizzleorm.sql)`EXCLUDED.nombre`,
                        privilegio: (0, _drizzleorm.sql)`EXCLUDED.privilegio`,
                        habilitado: (0, _drizzleorm.sql)`EXCLUDED.habilitado`,
                        vistoEn: (0, _drizzleorm.sql)`now()`,
                        enReloj: true
                    }
                });
            }
            const ausentes = await tx.update(_schema.usuariosBiometrico).set({
                enReloj: false
            }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuariosBiometrico.relojSerie, relojSerie), (0, _drizzleorm.eq)(_schema.usuariosBiometrico.enReloj, true), (0, _drizzleorm.sql)`${_schema.usuariosBiometrico.vistoEn} < now()`)).returning({
                codigo: _schema.usuariosBiometrico.codigoUsuario
            });
            return {
                nuevos,
                actualizados: usuarios.length - nuevos,
                yaNoEstan: ausentes.length
            };
        });
    }
    /** Todos los usuarios guardados con la persona vigente que tiene ese código (o `null`). */ async listarConPersona(filtro) {
        const condiciones = [
            filtro.relojSerie ? (0, _drizzleorm.eq)(_schema.usuariosBiometrico.relojSerie, filtro.relojSerie) : undefined
        ];
        if (filtro.busqueda) {
            const p = patron(filtro.busqueda);
            condiciones.push((0, _drizzleorm.or)((0, _drizzleorm.ilike)(_schema.usuariosBiometrico.codigoUsuario, p), (0, _drizzleorm.ilike)(_schema.usuariosBiometrico.nombre, p), (0, _drizzleorm.ilike)(nombreCompletoSql, p), (0, _drizzleorm.ilike)(_schema.personas.numeroDocumento, p)));
        }
        const filas = await this.db.select({
            relojSerie: _schema.usuariosBiometrico.relojSerie,
            codigo: _schema.usuariosBiometrico.codigoUsuario,
            nombre: _schema.usuariosBiometrico.nombre,
            privilegio: _schema.usuariosBiometrico.privilegio,
            habilitado: _schema.usuariosBiometrico.habilitado,
            enReloj: _schema.usuariosBiometrico.enReloj,
            vistoEn: _schema.usuariosBiometrico.vistoEn,
            personaId: _schema.personas.id,
            personaNombre: nombreCompletoSql,
            personaTipo: tipoPersonaSql
        }).from(_schema.usuariosBiometrico).leftJoin(_schema.personas, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personas.codigoBiometrico, _schema.usuariosBiometrico.codigoUsuario), (0, _drizzleorm.isNull)(_schema.personas.eliminadoEn))).where((0, _drizzleorm.and)(...condiciones)).orderBy((0, _drizzleorm.asc)(_schema.usuariosBiometrico.relojSerie), (0, _drizzleorm.asc)(_schema.usuariosBiometrico.codigoUsuario));
        return filas.map((f)=>({
                relojSerie: f.relojSerie,
                codigo: f.codigo,
                nombre: f.nombre,
                privilegio: f.privilegio,
                habilitado: f.habilitado,
                enReloj: f.enReloj,
                vistoEn: f.vistoEn,
                persona: f.personaId ? {
                    id: f.personaId,
                    nombreCompleto: f.personaNombre,
                    tipo: f.personaTipo
                } : null
            }));
    }
    /** ¿Ya llegó alguna foto? Sin ella, «persona sin reloj» sería toda persona con código y no significa nada. */ async hayFoto(relojSerie) {
        const [fila] = await this.db.select({
            serie: _schema.usuariosBiometrico.relojSerie
        }).from(_schema.usuariosBiometrico).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuariosBiometrico.enReloj, true), relojSerie ? (0, _drizzleorm.eq)(_schema.usuariosBiometrico.relojSerie, relojSerie) : undefined)).limit(1);
        return Boolean(fila);
    }
    async ultimaLectura() {
        const [fila] = await this.db.select({
            max: (0, _drizzleorm.sql)`max(${_schema.usuariosBiometrico.vistoEn})`
        }).from(_schema.usuariosBiometrico);
        return fila?.max ?? null;
    }
    /** Personas vigentes con código biométrico que ningún usuario presente en el reloj tiene. */ async personasConCodigoSinReloj(relojSerie, busqueda) {
        const filas = await this.db.select({
            codigo: _schema.personas.codigoBiometrico,
            id: _schema.personas.id,
            nombreCompleto: nombreCompletoSql,
            tipo: tipoPersonaSql
        }).from(_schema.personas).where((0, _drizzleorm.and)((0, _drizzleorm.isNull)(_schema.personas.eliminadoEn), (0, _drizzleorm.sql)`${_schema.personas.codigoBiometrico} IS NOT NULL`, (0, _drizzleorm.sql)`NOT EXISTS (SELECT 1 FROM ${_schema.usuariosBiometrico} u
            WHERE u.codigo_usuario = ${_schema.personas.codigoBiometrico} AND u.en_reloj
            ${relojSerie ? (0, _drizzleorm.sql)`AND u.reloj_serie = ${relojSerie}` : (0, _drizzleorm.sql)``})`, busqueda ? (0, _drizzleorm.or)((0, _drizzleorm.ilike)(nombreCompletoSql, patron(busqueda)), (0, _drizzleorm.ilike)(_schema.personas.numeroDocumento, patron(busqueda)), (0, _drizzleorm.ilike)(_schema.personas.codigoBiometrico, patron(busqueda))) : undefined)).orderBy((0, _drizzleorm.asc)(_schema.personas.apellidoPaterno), (0, _drizzleorm.asc)(_schema.personas.apellidoMaterno), (0, _drizzleorm.asc)(_schema.personas.nombres));
        return filas.map((f)=>({
                codigo: f.codigo ?? "",
                persona: {
                    id: f.id,
                    nombreCompleto: f.nombreCompleto,
                    tipo: f.tipo
                }
            }));
    }
    condicionSinCodigo(busqueda) {
        return (0, _drizzleorm.and)((0, _drizzleorm.isNull)(_schema.personas.eliminadoEn), (0, _drizzleorm.sql)`(${_schema.personas.codigoBiometrico} IS NULL OR ${_schema.personas.codigoBiometrico} = '')`, _clavesmarcadorepository.esPersonal, busqueda ? (0, _drizzleorm.or)((0, _drizzleorm.ilike)(nombreCompletoSql, patron(busqueda)), (0, _drizzleorm.ilike)(_schema.personas.numeroDocumento, patron(busqueda))) : undefined);
    }
    async contarPersonasSinCodigo() {
        const [fila] = await this.db.select({
            total: (0, _drizzleorm.sql)`count(*)::int`
        }).from(_schema.personas).where(this.condicionSinCodigo());
        return fila?.total ?? 0;
    }
    /** Personal vigente (docentes y administrativos) que no tiene código: nunca va a marcar. */ async personasSinCodigo(busqueda, pagina, limite) {
        const where = this.condicionSinCodigo(busqueda);
        const [{ total }] = await this.db.select({
            total: (0, _drizzleorm.sql)`count(*)::int`
        }).from(_schema.personas).where(where);
        const filas = await this.db.select({
            personaId: _schema.personas.id,
            nombreCompleto: nombreCompletoSql,
            documento: _schema.personas.numeroDocumento,
            tipo: tipoPersonaSql
        }).from(_schema.personas).where(where).orderBy((0, _drizzleorm.asc)(_schema.personas.apellidoPaterno), (0, _drizzleorm.asc)(_schema.personas.apellidoMaterno), (0, _drizzleorm.asc)(_schema.personas.nombres)).limit(limite).offset((pagina - 1) * limite);
        return {
            total,
            datos: filas.map((f)=>({
                    ...f,
                    tipo: f.tipo === "docente" ? "docente" : "administrativo"
                }))
        };
    }
    constructor(db){
        this.db = db;
    }
};
UsuariosBiometricoRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], UsuariosBiometricoRepository);

//# sourceMappingURL=usuarios-biometrico.repository.js.map