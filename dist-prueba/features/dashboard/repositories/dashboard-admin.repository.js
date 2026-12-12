"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "DashboardAdminRepository", {
    enumerable: true,
    get: function() {
        return DashboardAdminRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _dashboardreferenciarepository = require("./dashboard-referencia.repository");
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
const COLORES_ROLES = [
    "#3b82f6",
    "#10b981",
    "#f59e0b",
    "#8b5cf6",
    "#ec4899",
    "#06b6d4",
    "#64748b"
];
const NOMBRES_DIAS = [
    "Dom",
    "Lun",
    "Mar",
    "Mié",
    "Jue",
    "Vie",
    "Sáb"
];
let DashboardAdminRepository = class DashboardAdminRepository {
    async obtenerDatosAdmin() {
        const [usuariosRows, rolesRows, equiposRows, auditoriasRows, actividadSemanalRows, equiposRecientesRows, refPeriodo] = await Promise.all([
            this.db.select({
                total: (0, _drizzleorm.count)(),
                activos: (0, _drizzleorm.sql)`count(*) filter (where ${_schema.usuarios.estado} = 'activo')`,
                bloqueados: (0, _drizzleorm.sql)`count(*) filter (where ${_schema.usuarios.estado} = 'bloqueado')`,
                inactivos: (0, _drizzleorm.sql)`count(*) filter (where ${_schema.usuarios.estado} = 'inactivo')`,
                intentosFallidos: (0, _drizzleorm.sql)`coalesce(sum(${_schema.usuarios.intentosFallidos}), 0)`,
                sinAcceso30Dias: (0, _drizzleorm.sql)`count(*) filter (where ${_schema.usuarios.ultimoAcceso} is null or ${_schema.usuarios.ultimoAcceso} < NOW() - INTERVAL '30 days')`
            }).from(_schema.usuarios).where((0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn)),
            this.db.select({
                rol: _schema.roles.nombre,
                cantidad: (0, _drizzleorm.count)(_schema.usuarios.id)
            }).from(_schema.roles).leftJoin(_schema.usuarios, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarios.rolId, _schema.roles.id), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn))).where((0, _drizzleorm.eq)(_schema.roles.activo, true)).groupBy(_schema.roles.nombre).orderBy((0, _drizzleorm.desc)((0, _drizzleorm.count)(_schema.usuarios.id))),
            this.db.select({
                total: (0, _drizzleorm.count)(),
                activos: (0, _drizzleorm.sql)`count(*) filter (where ${_schema.equiposAutorizados.activo} = true)`
            }).from(_schema.equiposAutorizados).where((0, _drizzleorm.isNull)(_schema.equiposAutorizados.eliminadoEn)),
            this.db.select({
                id: _schema.bitacoraAuditoria.id,
                accion: _schema.bitacoraAuditoria.accion,
                tabla: _schema.bitacoraAuditoria.tabla,
                fecha: _schema.bitacoraAuditoria.registradoEn,
                ip: _schema.bitacoraAuditoria.direccionIp,
                usuarioNombre: (0, _drizzleorm.sql)`coalesce(${_schema.personas.nombres} || ' ' || ${_schema.personas.apellidoPaterno}, 'Sistema')`
            }).from(_schema.bitacoraAuditoria).leftJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.bitacoraAuditoria.usuarioId, _schema.usuarios.id)).leftJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).orderBy((0, _drizzleorm.desc)(_schema.bitacoraAuditoria.registradoEn)).limit(8),
            this.db.select({
                fecha: (0, _drizzleorm.sql)`to_char(${_schema.bitacoraAuditoria.registradoEn}, 'YYYY-MM-DD')`,
                totalEventos: (0, _drizzleorm.count)(),
                iniciosSesion: (0, _drizzleorm.sql)`count(*) filter (where ${_schema.bitacoraAuditoria.accion} = 'INICIAR_SESION')`,
                cambios: (0, _drizzleorm.sql)`count(*) filter (where ${_schema.bitacoraAuditoria.accion} != 'INICIAR_SESION')`
            }).from(_schema.bitacoraAuditoria).where((0, _drizzleorm.sql)`${_schema.bitacoraAuditoria.registradoEn} >= CURRENT_DATE - INTERVAL '6 days'`).groupBy((0, _drizzleorm.sql)`to_char(${_schema.bitacoraAuditoria.registradoEn}, 'YYYY-MM-DD')`).orderBy((0, _drizzleorm.sql)`to_char(${_schema.bitacoraAuditoria.registradoEn}, 'YYYY-MM-DD')`),
            this.db.select({
                id: _schema.equiposAutorizados.id,
                nombre: _schema.equiposAutorizados.nombre,
                tipo: _schema.equiposAutorizados.tipo,
                ultimoAcceso: _schema.equiposAutorizados.ultimoAcceso,
                autorizado: _schema.equiposAutorizados.autorizado,
                activo: _schema.equiposAutorizados.activo
            }).from(_schema.equiposAutorizados).where((0, _drizzleorm.isNull)(_schema.equiposAutorizados.eliminadoEn)).orderBy((0, _drizzleorm.desc)(_schema.equiposAutorizados.ultimoAcceso)).limit(4),
            this.referenciaRepo.obtenerPeriodoReferencia()
        ]);
        const u = usuariosRows[0] ?? {
            total: 0,
            activos: 0,
            bloqueados: 0,
            inactivos: 0,
            intentosFallidos: 0,
            sinAcceso30Dias: 0
        };
        const diasMap = new Map(actividadSemanalRows.map((r)=>[
                r.fecha,
                {
                    totalEventos: Number(r.totalEventos || 0),
                    iniciosSesion: Number(r.iniciosSesion || 0),
                    cambios: Number(r.cambios || 0)
                }
            ]));
        const actividadSemanal = [];
        for(let i = 6; i >= 0; i--){
            const d = new Date();
            d.setDate(d.getDate() - i);
            const fechaIso = d.toISOString().split("T")[0];
            const datosDia = diasMap.get(fechaIso) || {
                totalEventos: 0,
                iniciosSesion: 0,
                cambios: 0
            };
            actividadSemanal.push({
                dia: NOMBRES_DIAS[d.getDay()],
                fecha: fechaIso,
                totalEventos: datosDia.totalEventos,
                iniciosSesion: datosDia.iniciosSesion,
                cambios: datosDia.cambios
            });
        }
        const totalEquipos = Number(equiposRows[0]?.total || 0);
        const equiposActivos = Number(equiposRows[0]?.activos || 0);
        const cuentasBloqueadas = Number(u.bloqueados || 0);
        const intentosFallidos = Number(u.intentosFallidos || 0);
        return {
            kpis: {
                totalUsuarios: Number(u.total || 0),
                usuariosActivos: Number(u.activos || 0),
                usuariosBloqueados: cuentasBloqueadas,
                usuariosInactivos: Number(u.inactivos || 0),
                intentosFallidosHoy: intentosFallidos,
                sinAcceso30Dias: Number(u.sinAcceso30Dias || 0),
                totalEquipos,
                equiposActivos
            },
            distribucionRoles: rolesRows.map((r, i)=>({
                    rol: r.rol,
                    cantidad: Number(r.cantidad || 0),
                    fill: COLORES_ROLES[i % COLORES_ROLES.length]
                })),
            ultimasAuditorias: auditoriasRows.map((a)=>({
                    id: Number(a.id),
                    accion: a.accion,
                    tabla: a.tabla,
                    usuarioNombre: a.usuarioNombre,
                    fecha: a.fecha,
                    ip: a.ip ?? undefined
                })),
            actividadSemanal,
            equiposRecientes: equiposRecientesRows.map((e)=>({
                    id: e.id,
                    nombre: e.nombre,
                    tipo: e.tipo || "escritorio",
                    ultimoAcceso: e.ultimoAcceso ?? undefined,
                    autorizado: Boolean(e.autorizado),
                    activo: Boolean(e.activo)
                })),
            servicios: [
                {
                    nombre: "Año Escolar y Período",
                    estado: refPeriodo ? "operacional" : "degradado",
                    detalle: refPeriodo ? `Año ${refPeriodo.anio}${refPeriodo.periodoNombre ? ` · ${refPeriodo.periodoNombre}` : " activo"}` : "Sin año lectivo activo configurado"
                },
                {
                    nombre: "Equipos y Kioskos en Red",
                    estado: totalEquipos === 0 || equiposActivos === totalEquipos ? "operacional" : "degradado",
                    detalle: totalEquipos === 0 ? "Sin equipos registrados" : `${equiposActivos} de ${totalEquipos} dispositivos autorizados y activos`
                },
                {
                    nombre: "Seguridad y Accesos",
                    estado: cuentasBloqueadas > 0 ? "degradado" : "operacional",
                    detalle: cuentasBloqueadas > 0 ? `${cuentasBloqueadas} cuenta(s) bloqueada(s) · ${intentosFallidos} fallos hoy` : `Sin incidentes · ${Number(u.activos || 0)} usuarios activos`
                },
                {
                    nombre: "Bitácora y Auditoría",
                    estado: "operacional",
                    detalle: auditoriasRows.length > 0 ? "Trazabilidad activa e inmutable" : "Esperando registros de actividad"
                }
            ]
        };
    }
    constructor(db, referenciaRepo){
        this.db = db;
        this.referenciaRepo = referenciaRepo;
    }
};
DashboardAdminRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database,
        typeof _dashboardreferenciarepository.DashboardReferenciaRepository === "undefined" ? Object : _dashboardreferenciarepository.DashboardReferenciaRepository
    ])
], DashboardAdminRepository);

//# sourceMappingURL=dashboard-admin.repository.js.map