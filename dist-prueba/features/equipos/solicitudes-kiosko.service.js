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
    get SolicitudesKioskoService () {
        return SolicitudesKioskoService;
    },
    get codigoDeEquipo () {
        return _codigoequipoutil.codigoDeEquipo;
    }
});
const _crypto = /*#__PURE__*/ _interop_require_wildcard(require("crypto"));
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _constants = require("./constants");
const _equiposrepository = require("./repositories/equipos.repository");
const _solicitudeskioskorepository = require("./repositories/solicitudes-kiosko.repository");
const _codigoequipoutil = require("./utils/codigo-equipo.util");
const _firmakioskoutil = require("./utils/firma-kiosko.util");
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) return obj;
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") return {
        default: obj
    };
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) return cache.get(obj);
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) Object.defineProperty(newObj, key, desc);
            else newObj[key] = obj[key];
        }
    }
    newObj.default = obj;
    if (cache) cache.set(obj, newObj);
    return newObj;
}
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
const TABLA = "solicitudes_kiosko";
const sha256 = (valor)=>_crypto.createHash("sha256").update(valor).digest("hex");
let SolicitudesKioskoService = class SolicitudesKioskoService {
    findAll() {
        return this.solicitudes.findAll();
    }
    /** Nombre y código con que el administrador reconoce la computadora de esa llave. */ async computadoraDe(llavePublica) {
        const secretoHash = sha256(llavePublica.trim());
        const solicitud = await this.solicitudes.findBySecretoHash(secretoHash);
        if (!solicitud) return {
            nombre: "Kiosko",
            codigo: (0, _codigoequipoutil.codigoDeEquipo)(secretoHash)
        };
        const nombre = solicitud.nombre ?? `Kiosko ${await this.solicitudes.numeroDe(secretoHash)}`;
        return {
            nombre,
            codigo: solicitud.codigo
        };
    }
    /** Registra el navegador la primera vez y, después, informa el estado de su solicitud. */ async registrar(llavePublica) {
        if (!(0, _firmakioskoutil.importarLlavePublica)(llavePublica)) {
            throw new _common.BadRequestException("El identificador del equipo no es válido.");
        }
        // En `secreto_hash` va la huella de la llave pública; la privada nunca sale del navegador
        const secretoHash = sha256(llavePublica);
        const actual = await this.solicitudes.findBySecretoHash(secretoHash);
        const estado = (codigo, valor)=>this.conNumero(secretoHash, codigo, valor);
        if (!actual) {
            const pendientes = await this.solicitudes.contarPendientesActivas();
            if (pendientes >= _constants.MAX_SOLICITUDES_KIOSKO_PENDIENTES) {
                throw new _common.HttpException("Hay demasiadas solicitudes pendientes. Pida al administrador que las revise.", _common.HttpStatus.TOO_MANY_REQUESTS);
            }
            const codigo = (0, _codigoequipoutil.codigoDeEquipo)(secretoHash);
            await this.solicitudes.crear(codigo, secretoHash);
            return estado(codigo, _constants.ESTADO_SOLICITUD_KIOSKO.PENDIENTE);
        }
        if (actual.estado === _constants.ESTADO_SOLICITUD_KIOSKO.APROBADA && !await this.conservaClave(actual)) {
            // El kiosko se volvió a autorizar en otro navegador: este debe pedir aprobación otra vez
            await this.solicitudes.reabrir(actual.id);
            return estado(actual.codigo, _constants.ESTADO_SOLICITUD_KIOSKO.PENDIENTE);
        }
        await this.solicitudes.registrarConsulta(actual.id);
        return estado(actual.codigo, actual.estado);
    }
    async aprobar(id, equipoId, actorId, ip, nombre) {
        const solicitud = await this.obtener(id);
        if (solicitud.estado === _constants.ESTADO_SOLICITUD_KIOSKO.APROBADA) {
            throw new _common.BadRequestException("Esta solicitud ya fue aprobada.");
        }
        const equipo = await this.equipos.findById(equipoId);
        if (!equipo) throw new _common.NotFoundException("Equipo no encontrado.");
        if (!equipo.activo) {
            throw new _common.BadRequestException("No se puede autorizar un equipo desactivado.");
        }
        if (nombre?.trim()) await this.exigirNombreLibre(nombre.trim(), id);
        // La llave del navegador pasa a identificar al kiosko; reemplaza la anterior
        await this.equipos.authorize(equipoId, solicitud.secretoHash, actorId);
        await this.solicitudes.resolver(id, _constants.ESTADO_SOLICITUD_KIOSKO.APROBADA, actorId, equipoId);
        if (nombre?.trim()) await this.solicitudes.renombrar(id, nombre.trim());
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: TABLA,
            registroId: id,
            valorAnterior: {
                estado: solicitud.estado
            },
            valorNuevo: {
                estado: _constants.ESTADO_SOLICITUD_KIOSKO.APROBADA,
                codigo: solicitud.codigo,
                equipoId,
                nombre: nombre?.trim() || solicitud.nombre
            },
            direccionIp: ip
        });
    }
    async rechazar(id, actorId, ip) {
        const solicitud = await this.obtener(id);
        if (solicitud.estado !== _constants.ESTADO_SOLICITUD_KIOSKO.PENDIENTE) {
            throw new _common.BadRequestException("Solo se puede rechazar una solicitud pendiente.");
        }
        await this.solicitudes.resolver(id, _constants.ESTADO_SOLICITUD_KIOSKO.RECHAZADA, actorId, null);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: TABLA,
            registroId: id,
            valorAnterior: {
                estado: solicitud.estado
            },
            valorNuevo: {
                estado: _constants.ESTADO_SOLICITUD_KIOSKO.RECHAZADA,
                codigo: solicitud.codigo
            },
            direccionIp: ip
        });
    }
    async renombrar(id, nombre, actorId, ip) {
        const solicitud = await this.obtener(id);
        await this.exigirNombreLibre(nombre, id);
        await this.solicitudes.renombrar(id, nombre);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: TABLA,
            registroId: id,
            // El código no cambia: con él se sigue lo marcado en la computadora antes y después
            valorAnterior: {
                codigo: solicitud.codigo,
                nombre: solicitud.nombre
            },
            valorNuevo: {
                codigo: solicitud.codigo,
                nombre
            },
            direccionIp: ip
        });
    }
    /** La computadora aprobada deja de funcionar de inmediato; se puede volver a aprobar. */ async revocar(id, actorId, ip) {
        const solicitud = await this.obtener(id);
        if (solicitud.estado !== _constants.ESTADO_SOLICITUD_KIOSKO.APROBADA) {
            throw new _common.BadRequestException("Solo se puede revocar un kiosko aprobado.");
        }
        if (solicitud.equipoId) {
            await this.equipos.revocar(solicitud.equipoId, solicitud.secretoHash);
        }
        await this.solicitudes.resolver(id, _constants.ESTADO_SOLICITUD_KIOSKO.REVOCADA, actorId, null);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: TABLA,
            registroId: id,
            valorAnterior: {
                estado: solicitud.estado,
                equipoId: solicitud.equipoId
            },
            valorNuevo: {
                estado: _constants.ESTADO_SOLICITUD_KIOSKO.REVOCADA,
                codigo: solicitud.codigo
            },
            direccionIp: ip
        });
    }
    async exigirNombreLibre(nombre, id) {
        if (await this.solicitudes.existeNombre(nombre, id)) {
            throw new _common.BadRequestException("Otro kiosko ya tiene ese nombre.");
        }
    }
    async conNumero(secretoHash, codigo, estado) {
        return {
            codigo,
            estado,
            numero: await this.solicitudes.numeroDe(secretoHash)
        };
    }
    async obtener(id) {
        const solicitud = await this.solicitudes.findById(id);
        if (!solicitud) throw new _common.NotFoundException("Solicitud no encontrada.");
        return solicitud;
    }
    async conservaClave(solicitud) {
        const equipo = await this.equipos.findByTokenHash(solicitud.secretoHash);
        return equipo?.id === solicitud.equipoId;
    }
    constructor(solicitudes, equipos, auditService){
        this.solicitudes = solicitudes;
        this.equipos = equipos;
        this.auditService = auditService;
    }
};
SolicitudesKioskoService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _solicitudeskioskorepository.SolicitudesKioskoRepository === "undefined" ? Object : _solicitudeskioskorepository.SolicitudesKioskoRepository,
        typeof _equiposrepository.EquiposRepository === "undefined" ? Object : _equiposrepository.EquiposRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], SolicitudesKioskoService);

//# sourceMappingURL=solicitudes-kiosko.service.js.map