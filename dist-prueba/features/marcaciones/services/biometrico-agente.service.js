"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "BiometricoAgenteService", {
    enumerable: true,
    get: function() {
        return BiometricoAgenteService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../../common/services/audit.service");
const _constants = require("../../equipos-acceso/constants");
const _equiposaccesorepository = require("../../equipos-acceso/repositories/equipos-acceso.repository");
const _biometricoservice = require("../../biometrico/biometrico.service");
const _repositories = require("../../biometrico/repositories");
const _usuariosrelojservice = require("../../biometrico/usuarios-reloj.service");
const _repositories1 = require("../repositories");
const _marcacionesbiometricasservice = require("./marcaciones-biometricas.service");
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
function normalizarFechaHoraReloj(valor) {
    return valor.trim().replace("T", " ");
}
let BiometricoAgenteService = class BiometricoAgenteService {
    async cuentaVigente(cuenta) {
        const usuario = await this.equiposRepository.findUsuarioPorCuenta(cuenta.trim());
        if (!usuario) throw new _common.NotFoundException(`La cuenta «${cuenta.trim()}» no existe.`);
        if (usuario.eliminado || usuario.estado !== "activo") {
            throw new _common.ForbiddenException(`La cuenta «${cuenta.trim()}» está inactiva o eliminada.`);
        }
        return usuario.id;
    }
    async solicitarEquipo(dto, ip) {
        const usuarioId = await this.cuentaVigente(dto.cuenta);
        const equipoHash = dto.equipoHash.trim();
        const { equipo, creada } = await this.equiposRepository.crearSolicitud({
            usuarioId,
            equipoHash,
            nombre: dto.nombre.trim(),
            plataforma: _constants.PLATAFORMA_AGENTE_BIOMETRICO,
            ip
        });
        if (creada) {
            await this.auditService.log({
                usuarioId,
                accion: "crear",
                tabla: "equipos_acceso",
                registroId: equipo.id,
                valorNuevo: {
                    estado: equipo.estado,
                    nombre: dto.nombre.trim(),
                    origen: "agente-biometrico"
                },
                direccionIp: ip
            });
        }
        return {
            estado: _constants.NOMBRE_ESTADO_AGENTE[equipo.estado],
            vigenteHasta: equipo.vigenteHasta
        };
    }
    async estadoEquipo(cuenta, equipoHash) {
        const usuarioId = await this.cuentaVigente(cuenta);
        const equipo = await this.equiposRepository.findPorUsuarioYHash(usuarioId, equipoHash.trim());
        if (!equipo) {
            throw new _common.NotFoundException("El equipo no ha solicitado aprobación. Solicítela primero.");
        }
        await this.equiposRepository.registrarUltimoAcceso(equipo.id);
        return {
            estado: _constants.NOMBRE_ESTADO_AGENTE[equipo.estado],
            vigenteHasta: equipo.vigenteHasta
        };
    }
    obtenerProgramacion() {
        return this.biometricoService.obtenerProgramacion();
    }
    listarSincronizaciones() {
        return this.biometricoService.listarSincronizaciones();
    }
    async sincronizarUsuarios(dto) {
        const resultado = await this.usuariosReloj.recibirFoto(dto);
        this.logger.log(`Usuarios del reloj ${dto.relojSerie.trim()}: ${resultado.recibidos} recibidos, ${resultado.nuevos} nuevos, ${resultado.actualizados} actualizados, ${resultado.yaNoEstan} ya no están.`);
        return resultado;
    }
    async sincronizar(dto) {
        const relojSerie = dto.relojSerie.trim();
        const equipo = dto.equipo?.trim() || null;
        const normalizadas = dto.marcaciones.map((item)=>({
                codigoUsuario: item.codigoUsuario.trim(),
                fechaHora: normalizarFechaHoraReloj(item.fechaHora),
                tipoReloj: item.tipoReloj?.trim() || undefined
            }));
        const insertadas = await this.crudasRepository.insertarLote(relojSerie, normalizadas);
        const mayorDelLote = normalizadas.reduce((max, item)=>max === null || item.fechaHora > max ? item.fechaHora : max, null);
        const ultimaMarca = dto.ultimaMarca ? normalizarFechaHoraReloj(dto.ultimaMarca) : mayorDelLote;
        if (ultimaMarca) {
            await this.biometricoRepository.registrarSincronizacion(relojSerie, ultimaMarca, equipo);
        }
        const resumen = await this.procesadorService.procesarPendientes();
        this.logger.log(`Sincronización HTTPS recibida del reloj ${relojSerie}${equipo ? ` (${equipo})` : ""}: ${dto.marcaciones.length} recibidas, ${insertadas} nuevas, ${resumen.procesadas} procesadas, ${resumen.rechazadas} rechazadas, ${resumen.enEspera} en espera.`);
        return {
            relojSerie,
            recibidas: dto.marcaciones.length,
            insertadas,
            procesadas: resumen.procesadas,
            rechazadas: resumen.rechazadas,
            enEspera: resumen.enEspera,
            ultimaMarca
        };
    }
    constructor(biometricoService, biometricoRepository, crudasRepository, procesadorService, equiposRepository, auditService, usuariosReloj){
        this.biometricoService = biometricoService;
        this.biometricoRepository = biometricoRepository;
        this.crudasRepository = crudasRepository;
        this.procesadorService = procesadorService;
        this.equiposRepository = equiposRepository;
        this.auditService = auditService;
        this.usuariosReloj = usuariosReloj;
        this.logger = new _common.Logger(BiometricoAgenteService.name);
    }
};
BiometricoAgenteService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _biometricoservice.BiometricoService === "undefined" ? Object : _biometricoservice.BiometricoService,
        typeof _repositories.BiometricoRepository === "undefined" ? Object : _repositories.BiometricoRepository,
        typeof _repositories1.MarcacionesBiometricasRepository === "undefined" ? Object : _repositories1.MarcacionesBiometricasRepository,
        typeof _marcacionesbiometricasservice.MarcacionesBiometricasService === "undefined" ? Object : _marcacionesbiometricasservice.MarcacionesBiometricasService,
        typeof _equiposaccesorepository.EquiposAccesoRepository === "undefined" ? Object : _equiposaccesorepository.EquiposAccesoRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _usuariosrelojservice.UsuariosRelojService === "undefined" ? Object : _usuariosrelojservice.UsuariosRelojService
    ])
], BiometricoAgenteService);

//# sourceMappingURL=biometrico-agente.service.js.map